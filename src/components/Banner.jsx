import restaurantPicture from "../assets/hashtaurante.webp";

const Banner = () => {
  return (
    <div className="banner">
        <img src={restaurantPicture} alt="Banner do restaurante" />
    </div>
  )
}

export default Banner