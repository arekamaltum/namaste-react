// const heading =document.createElement("h2")
// heading.innerText="hello kamal";
// document.getElementById("root").appendChild(heading);
// const heading=()=>{
//     const heading =document.createElement("h2")
//     heading.innerText="hello kamal";
//     document.getElementById("root").appendChild(heading);
// }
// heading();

{/* <div id="parent">
    <div id="child">
        <h1></h1>
    </div>
</div> */}

const parent=React.createElement("div",{id:"parent"},React.createElement("div",{id:"child"},[React.createElement("h1",{},"hello world using nested div"),React.createElement("h2",{},"hello world using nested div")]));
const root=ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);









// const heading=React.createElement("h3",{id:"kamal",abc:"xyz"},"hello world from react by Kamal");
// const root =ReactDOM.createRoot(document.getElementById("root"));
// root.render(heading)