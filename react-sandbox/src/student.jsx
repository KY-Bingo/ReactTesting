export function Student(props){
    return (
        <div className="student">
            <h1>Name: {props.name}</h1>
            {props.children}
        </div>
    );
}
export function DestructuredStudent({name, grades, condition, children}){
    return(
        <div className="student">
            <h1>Name: {name}</h1>
            <p>Grades: {grades}</p>
            <p>Condition: {condition}</p>
            {children}
        </div>
    )
}

export function DefaultButton({name = "defBtn", index = 98, isDisabled = false}){
    return(
        <section>
            <h1>My name is: {name}</h1>
            <p>Index: {index}</p>
            <button disabled = {isDisabled}>Click me</button>
        </section>
    )
}
export function Button({text = "Click Me!", color = "beige", fontSize = 12, handleClick}){
    const buttonStyle = {
        color: color,
        fontSize: fontSize+"px"
    }
    return(
        <button onClick={handleClick} style={buttonStyle}>
            {text}
        </button>
    )
}
export function LinkButton({url}){
    const handleButtonClick = (url) =>{
        window.location.href = url
    }
    const toGarmin = () =>{
        window.location.href = "https://www.garmin.com/en-CA/"
    }
    return (
        <div>
            {/* Note to self: You must add an arrow function so that it only triggers when onCLick is invoked */}
            <button onClick={()=>handleButtonClick(url)}>To google</button>
            {/* Second button showing a different way we can do it with our Button (not lowercase button) component */}
            <Button handleClick={toGarmin}>Click here for something else</Button>
        </div>
    )
}

function ListItem({item}){
    const title = Object.entries(item)[1][1]
    return(
        <section>
            <h1>{title}</h1>
            {Object.entries(item).map((property) =>{
                return <li>{property[0]}: {property[1]}</li>
            })}       
        </section>
    )
}
function List(props){
    return(
        <ul>
            <h1>{props.name}</h1>
            {props.items.map((item)=>{
                return <ListItem item = {item}/>;
            })}
        </ul>
    )
}

export function RenderLaptops(){
    const laptops = [
        { brand: "Apple", model: "MacBook Air M3", price: 1099 },
        { brand: "Dell", model: "XPS 13", price: 1199 },
        { brand: "Lenovo", model: "ThinkPad X1 Carbon", price: 1449 },
        { brand: "HP", model: "Spectre x360", price: 1399 },
        { brand: "ASUS", model: "ROG Zephyrus G14", price: 1599 },
        { brand: "Acer", model: "Swift Go 14", price: 799 }
    ];
    return(
        <List items = {laptops}></List>
    )
}



