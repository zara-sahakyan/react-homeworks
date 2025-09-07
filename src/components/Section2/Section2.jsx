
import Card from '../Card/Card';
import Code from '../Code/Code';
import videoImg1 from '../../assets/images/video.png';
import './Section2.css'

const Section2 = () => {
    const videos = [
        {
            title: "First video",
            description: "Video Description",
            image: videoImg1,
            link: "#"
        },
        {
            title: "First video",
            description: "Video Description",
            image: videoImg1,
            link: "#"
        },
        {
            title: "First video",
            description: "Video Description",
            image: videoImg1,
            link: "#"
        }

    ];

    const quantity = videos.length;

    return (
    <div className="section section1">
        <h2>Write components with code and markup</h2>
        <p className="txt-general">React components are JavaScript functions. Want to show some content conditionally? Use an 
        <code dir="ltr">if</code> statement. Displaying a list? Try array, <code dir="ltr">map()</code>. Learning React is learning programming. 
        </p>
        <div className="video">
            <Code/>
            <div className="right visual-section">
                <p className="quantity-videos">{quantity} videos</p>
                    <div className="div-wrapper">
                        {videos.map((video, index) => (
                            <Card
                                key={index}
                                videoTitle={video.title}
                                videoDescription={video.description}
                                videoImg={video.image}
                                videoLink={video.link}
                            />
                        ))}
                    </div>
            </div>
           

        </div>
        <p className="txt-general">
            This markup syntax is called JSX. It is a JavaScript syntax extension popularized by React. Putting JSX markup close to related rendering logic makes React components easy to create, maintain, and delete.        
        </p>
    </div>
    );
};

export default Section2;