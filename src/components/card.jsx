function Card(props){
    return(
        <div className="card">
            <h2>title:{props.title}</h2>
            <p>paragraph:{props.paragraph}</p>
        </div>
    )
}
export  default Card;
