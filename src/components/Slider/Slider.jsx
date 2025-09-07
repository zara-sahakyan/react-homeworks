import './Slider.css';
import slideimg1 from '../../assets/images/slide1.png';
import slideimg2 from '../../assets/images/slide2.png';
import slideimg3 from '../../assets/images/slide3.png';
const Slider = () => {
  return (
    <div className="slider-row">
      <div className="slider-track">
        <img src={slideimg1} alt="Slide 1" />
        <img src={slideimg2} alt="Slide 2" className="skewed-opposite1"/>
        <img src={slideimg3} alt="Slide 3" className="skewed-opposite2"/>

        <img src={slideimg1} alt="Slide 1 repeat" />
        <img src={slideimg2} alt="Slide 2 repeat" className="skewed-opposite1"/>
        <img src={slideimg3} alt="Slide 3 repeat" className="skewed-opposite2"/>
      </div>
    </div>
  );
};

export default Slider;
