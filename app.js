
// <div id="parent">
//     <div id="child">
//         <h1>i'm H1 tag</h1>
//         <h2>I'm H2 tag</h2>
//     </div>
// </div>


const parent = React.createElement(
    "div",
    {id: 'parent'},
    React.createElement(
        'div',
        {id: 'child'},
        [React.createElement('h1',{},"I'm H1 tag"),React.createElement('h2',{},"I'm H2 tag")]
    )
)

const root = ReactDOM.createRoot(document.getElementById('root'))
root.render(parent)
console.log(parent)