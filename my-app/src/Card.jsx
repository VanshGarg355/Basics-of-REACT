import Product from './assets/goku.png'
function Card() {
return (
    <div className="card">
        <img className="card-img" src={Product} width="200px" alt="Food" />
        <h2 className="card-title">GOKU Delicious Food Center</h2>
        <p className="card-description">This is a description of the food.</p>
    </div>
  );
}
export default Card;