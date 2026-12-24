
function About(props) {
    console.log(props.name)
    return <div>
        <h1>i Am about.... {props.name}</h1>
        {props.children}
    </div>
}

export default About