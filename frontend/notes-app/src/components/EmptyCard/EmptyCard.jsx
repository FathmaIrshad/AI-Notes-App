import React from 'react'

const EmptyCard = ({isSearch}) => {
  return (
    <div className="w-screen h-screen flex flex-col justify-center items-center">
        <img src= "https://res.cloudinary.com/domacne8q/image/upload/v1795509867/round-icons-UfOBIv_buTA-unsplash_rthavq.jpg" alt="empty Note" className="h-60 w-60" />
        <h3>{isSearch ? "No matching notes found" : "No notes yet"}</h3>
        <p>{isSearch
          ? "Oops! We couldn't find any notes matching your search. Try a different keyword or clear the search bar."
          : "Start creating your first note! Click the '+' button in the bottom-right corner to jot down your thoughts, ideas, and reminders."}
        </p>
    </div>
  );
};

export default EmptyCard;





