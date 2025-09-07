import Card from '../Card/Card';
import Code from '../Code/Code';
import videoImg1 from '../../assets/images/video.png';
import './Section1.css'

const Section1 = () => {
    return (
    <div className="section section1">
        <h2>Create user interfaces from components</h2>
        <p className="txt-general">React lets you build user interfaces out of individual pieces called components. Create your own React components like <code>Thumbnail</code>, 
        <code dir="ltr" >LikeButton</code>, <code dir="ltr">Video</code>. 
        Then combine them into entire screens, pages, and apps.
        </p>
        <div className="video">
            <Code/>
            <div className="right visual-section">
                <div className="div-wrapper">            
                    <Card videoTitle="First video" videoDescription="Video Description" videoImg={videoImg1} videoLink="#"/>
                </div>
            </div>

        </div>
        <p className="txt-general">Whether you work on your own or with thousands of other developers, using React feels the same. It is designed to let you seamlessly combine components written by independent people, teams, and organizations.
        </p>
    </div>
    );
};

export default Section1;