require("dotenv").config();

// const config=require("./config.json");
const mongoose=require("mongoose");

// mongoose.connect(config.connectionString);

mongoose
    .connect(process.env.MONGODB_URI)
    .then(()=>console.log("Connected to MongoDB"))
    .catch((err)=>console.error("MongoDB connection error: ",err));

const {GoogleGenAI, Type}=require("@google/genai");
const User=require("./models/user.model");
const Note=require("./models/note.model");
const bcrypt=require("bcrypt");

const express=require("express");
const app=express();
const cors=require("cors");
const PORT=process.env.PORT || 8000;
// Automatically reads GEMINI_API_KEY from process.env
const ai=new GoogleGenAI({});

const jwt=require("jsonwebtoken");
const {authenticateToken}=require("./utilities");

app.use(express.json());
app.use(cors({origin:"*"}));



//Create Account
app.post("/create-account", async(req,res)=>{
    const {fullName,email,password}=req.body;
    if (!fullName){
        return res
            .status(400)
            .json({error:true, message:"Full Name is required"});
    }
    if (!email){
        return res
            .status(400)
            .json({error:true,message:"Email is required"});
    }
    if (!password){
        return res
            .status(400)
            .json({error:true, message:"Password is required"});
    }

    const isUser=await User.findOne({email:email});

    if (isUser){
        return res.json({
            error:true,
            message:"User already exists"
        })
    }
    const hashedPassword=await bcrypt.hash(password,10);

    const user=new User({
        fullName,
        email,
        password:hashedPassword
    });
    await user.save();

    const accessToken=jwt.sign({_id: user._id, email: user.email},process.env.ACCESS_TOKEN,{
        expiresIn:"30d",
    });
    return res.json({
        error:false,
        user,
        accessToken,
        message:"Registration Successful"
    });
})

//Login Account
app.post("/login", async(req,res)=>{
    const {email,password}=req.body;
    if (!email){
        return res
            .status(400)
            .json({error:true,message:"Email is required"});
    }
    if (!password){
        return res
            .status(400)
            .json({error:true, message:"Password is required"});
    }
    try{
        const userInfo=await User.findOne({email:email.trim().toLowerCase()});

        if (!userInfo){
            return res
                .status(400) 
                .json({
                error:true,
                message:"User not found"
            })
        }
        const isPasswordValid=await bcrypt.compare(password,userInfo.password);

        if (!isPasswordValid){
            return res
                .status(401)
                .json({error:true, message:"Invalid credentials"});
        }
            const accessToken=jwt.sign(
                {_id: userInfo._id, email: userInfo.email },
                process.env.ACCESS_TOKEN,{expiresIn:"30d"}
            );

            return res.json({
                error:false,
                email: userInfo.email,
                accessToken,
                message:"Login Successful"
            });
    }catch (err) {
        console.error(err);
        return res.status(500).json({ error: true, message: "Internal Server Error" });
    }

    
})

app.get("/get-user",authenticateToken,async(req,res)=>{
    const foundUser=await User.findOne({_id:req.user._id});
    try{
        if (!foundUser){
            return res.json({
                error:true,
                message:"User does not exist"
            })
        }
        return res.json({
            error:false,
            foundUser,
            message:""
        })
    }catch(err){
        console.log(err)
        return res.json({error:true,message:"Internal Server Error"})
    }
})

app.get("/get-all-notes",authenticateToken,async(req,res)=>{
    const userId=req.user._id
    try{
        const foundnotes=await Note.find({userId:userId}).sort({isPinned:-1});
        return res.json({
            error:false,
            foundnotes,
            message:"All notes retrieved successfully"
        })
    }catch(err){
        console.log(err);
        return res
        .status(500)
        .json({
            error:true,
            message:"Internal Server Error"
        })
    }
})

app.post("/add-note",authenticateToken,async(req,res)=>{
    const {title,content,tags}=req.body
    const userId = req.user._id;      
    if (!title){
        return res
            .status(400)
            .json({error:true,message:"Title is required"});
    }
    if (!content){
        return res
            .status(400)
            .json({error:true,message:"Content is required"});
    }
    try{
        const note=new Note({
            title,
            content,
            tags:tags||[],
            userId
        });
        await note.save();

        return res.json({
            error:false,
            note,
            message:"Note added Successfully"
        })
    }catch(error){
        console.log(error);
        return res
            .status(500)
            .json({
            error:true,
            message:"Internal Server Error",
        })
    }
})

app.put("/edit-note/:noteId",authenticateToken,async(req,res)=>{
    const {title,content,tags,isPinned}=req.body;
    const userId = req.user._id;
    const noteId = req.params.noteId;      
    try{
        const foundNote=await Note.findOne({_id:noteId, userId:req.user._id});
        if (!foundNote){
            return res
                .status(400)
                .json({error:true,message:"Note not found"})
        }else{
            if (title) foundNote.title=title;
            if (content) foundNote.content=content;
            if (tags && Array.isArray(tags)) { foundNote.tags=Array.from(new Set([...foundNote.tags,...tags]))  }
        }
        await foundNote.save();

        return res.json({
            error:false,
            foundNote,
            message:"Note updated Successfully"
        })
    }catch(error){
        console.log(error)
        return res
            .status(500)
            .json({
            error:true,
            message:"Internal Server Error",
        })
    }
})

app.put("/update-note-pinned/:noteId",authenticateToken,async(req,res)=>{
    const {isPinned}=req.body;
    const userId = req.user._id;
    const noteId = req.params.noteId;      
    try{
        const foundNote=await Note.findOne({_id:noteId, userId:req.user._id});
        if (!foundNote){
            return res
                .status(400)
                .json({error:true,message:"Note not found"})
        }else{
            foundNote.isPinned=isPinned || false;
        }
        await foundNote.save();

        return res.json({
            error:false,
            foundNote,
            message:"Note updated Successfully"
        })
    }catch(error){
        console.log(error)
        return res
            .status(500)
            .json({
            error:true,
            message:"Internal Server Error",
        })
    }
})
    
app.delete("/delete-note/:noteId", authenticateToken,async(req,res)=>{
    try{
        const userId=req.user._id;
        const noteId=req.params.noteId;
        const foundNote=await Note.findOne({_id:noteId,userId:userId});
        if (!foundNote){
            return res
                .json({
                    error:true,
                    message:"Note not found"
                })
        }
        await Note.deleteOne({_id:noteId,userId:userId})
        return res.json({
            error:false,
            message:"Note Deleted Successfully"
        })
        
    }catch(err){
        console.log(err)
        return res
            .status(500)
            .json({
                error:true,
                message:"Internal server Error"
            })
    }
})

app.post("/forgot-password", async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ error: true, message: "Email is required" });
  }

  try {
    const user = await User.findOne({ email: email.trim().toLowerCase() });
    if (!user) {
      return res.status(404).json({ error: true, message: "No account found with that email" });
    }

    // Create a short-lived token (15 mins) unique to this user's current password hash
    const secret = process.env.ACCESS_TOKEN + user.password;
    const resetToken = jwt.sign({ _id: user._id, email: user.email }, secret, {
      expiresIn: "15m",
    });

    const resetLink = `http://localhost:5173/reset-password/${user._id}/${resetToken}`;
    console.log("Password Reset Link:", resetLink);

    return res.json({
      error: false,
      message: "Password reset link generated",
      resetLink, // Returned for easy local testing without an email server
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: true, message: "Internal Server Error" });
  }
});

// Reset Password - Verifies token and saves new hashed password
app.post("/reset-password/:userId/:token", async (req, res) => {
  const { userId, token } = req.params;
  const { newPassword } = req.body;

  if (!newPassword || newPassword.length < 6) {
    return res.status(400).json({
      error: true,
      message: "New password must be at least 6 characters",
    });
  }

  try {
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ error: true, message: "Invalid reset link" });
    }

    // Verify token (automatically invalidates once the password is changed!)
    const secret = process.env.ACCESS_TOKEN + user.password;
    jwt.verify(token, secret);

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;
    await user.save();

    return res.json({
      error: false,
      message: "Password reset successful! You can now log in.",
    });
  } catch (err) {
    return res.status(400).json({
      error: true,
      message: "Reset link is invalid or has expired",
    });
  }
});

// 1. Structured Data Extraction: Auto-Generate Tags (Strict JSON Output)
app.post("/ai/generate-tags",authenticateToken,async(req,res)=>{
    const {title,content}=req.body;

    if(!title && !content){
        return res.status(400).json ({
            error:true,
            message:"Title or content is required"
        });
    }
    try{
        const response=await ai.models.generateContent({
            model:"gemini-3.5-flash-lite",
            contents:`Generate 3 to 5 short, single-word lowercase tags for this note.\nTitle: ${title}\nContent: ${content}`,
            config:{
                responseMimeType:"application/json",
                responseSchema:{
                    type:Type.OBJECT,
                    properties:{
                        tags:{
                            type:Type.ARRAY,
                            items:{type:Type.STRING},
                            description:"3 to 5 short lowercase tags without # symbol",
                        },
                    },
                    required:["tags"],
                }
            }
        });
        const data=JSON.parse(response.text);
        return res.json({
            error:false,
            tags:data.tags
        });
    }catch(error){
        console.error("AI Tag Error: ",error);
        return res.status(500).json({
            error:true,
            message:"Failed to generate tags"
        });
    }
})

// 2. Text Summarization: Condense Note Content
app.post("/ai/summarize", authenticateToken, async (req, res) => {
  const { content } = req.body;

  if (!content || content.trim().length < 20) {
    return res.status(400).json({
      error: true,
      message: "Please write a bit more content before summarizing",
    });
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: content,
      config: {
        systemInstruction:
          "You are a concise note assistant. Summarize the user's note into 2 to 4 clear, short bullet points using '-' for bullets. Return only the summary with no introductory text.",
      },
    });

    return res.json({
      error: false,
      summary: response.text.trim(),
    });
  } catch (err) {
    console.error("AI Summarize Error:", err);
    return res.status(500).json({ error: true, message: "Failed to summarize note" });
  }
});


app.listen(PORT,()=>console.log('Server running on port ${PORT}'));

module.exports=app