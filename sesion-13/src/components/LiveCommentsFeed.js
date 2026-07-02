import React, { useEffect, useState } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";

const LiveCommentsFeed = () => {
  const [comments, setComments] = useState([]);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "comments"), (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setComments(data);
    });

    // Cleanup pattern: unsubscribe when component unmounts
    return () => unsubscribe();
  }, []);

  return (
    <div>
      <h2>Live Comments Feed</h2>
      <ul>
        {comments.map((c) => (
          <li key={c.id}>
            {c.user}: {c.text}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default LiveCommentsFeed;
