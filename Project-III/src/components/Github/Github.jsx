import React, { useEffect } from "react";
import { useLoaderData } from "react-router-dom";

function Github() {
    const data = useLoaderData();
//   const [data, setData] = React.useState();
//   useEffect(() => {
//     fetch("https://api.github.com/users/hiteshchoudhary")
//       .then((res) => res.json())
//       .then((data) => {
//         console.log(data);
//         setData(data);
//       });
//   });
  return (
    <div className="bg-gray-600 text-center text-white p-4 text-3xl">
      Github Followers: {data?.followers}
      <img className="mx-auto" src={data?.avatar_url} alt="Git picture" />
    </div>
  );
}

export default Github;


export const githubInfo = async () => {
    const res = await fetch("https://api.github.com/users/hiteshchoudhary");
    return res.json();
}