import './Activity1.css'

const sty = {
    border: "2px solid black",
}

function Activity1(props) {
    return (
        <div style={sty}>
            <h1>My Favorite Foods</h1>
            <div className="food-container">
                <div className="food1">
                    <p>{props.foods[0].dish}</p>
                    <p>{props.foods[0].place}</p>
                </div>

                <div className="food2">
                    <p>{props.foods[1].dish}</p>
                    <p>{props.foods[1].place}</p>
                </div>

                <div className="food3">
                    <p>{props.foods[2].dish}</p>
                    <p>{props.foods[2].place}</p>
                </div>
            </div>
        </div>
    )
}

export default Activity1