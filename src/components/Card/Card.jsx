import './Card.css'
import heartIcon from '../../assets/images/heart-icon.png';
const Card = ({ videoTitle, videoDescription, videoImg, videoLink}) => {

    return (
                <div className="video-wrapper">
                    <a href={videoLink} target="_blank"><img src={videoImg} className="video-img" alt="video-img" /></a>
                    <div class="link-wrapper">
                        <a href={videoLink} target="_blank">{videoTitle}</a>
                        <a href={videoLink} target="_blank">{videoDescription}</a>
                    </div>

                    <button><img src={heartIcon} className="heart-icon" alt="heart-icon" /></button>
                </div>
    );
};

export default Card;