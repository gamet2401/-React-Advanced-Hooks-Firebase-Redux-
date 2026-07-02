import React from "react";
import useCurrentTime from "../hooks/useCurrentTime";

const Clock = () => {
  const time = useCurrentTime();
  return <h2>Current Time: {time}</h2>;
};

export default Clock;
