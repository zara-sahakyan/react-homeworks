import Card from '../Card/Card';
import Code from '../Code/Code';
import Search from '../Search/Search';
import videoImgNew1 from '../../assets/images/v1.png';
import videoImgNew2 from '../../assets/images/v2.png';
import videoImgNew3 from '../../assets/images/v3.png';
import './Section3.css';

const Section3 = () => {
    const videos = [
        {
            title: "React: The Documentary",
            description: "The origin story of React",
            image: videoImgNew1,
            link: "https://www.youtube.com/watch?v=8pDqJVdNa44"
        },
        {
            title: "Rethinking Best Practices",
            description: "Pete Hunt (2013)",
            image: videoImgNew2,
            link: "https://www.youtube.com/watch?v=x7cQ3mrcKaY"
        },
        {
            title: "Introducing React Native",
            description: "Tom Occhino (2015)",
            image: videoImgNew3,
            link: "https://www.youtube.com/watch?v=KVZ-P-ZI6W4"
        },
        {
            title: "Introducing React Hooks",
            description: "Sophie Alpert and Dan Abramov (2018)",
            image: videoImgNew1,
            link: "https://www.youtube.com/watch?v=8pDqJVdNa44"
        },
        {
            title: "Introducing Server Components",
            description: "Dan Abramov and Lauren Tan (2020)",
            image: videoImgNew2,
            link: "https://www.youtube.com/watch?v=x7cQ3mrcKaY"
        }
    ];

    const quantity = videos.length;

    return (
        <div className="section section1">
            <h2>Add interactivity wherever you need it</h2>
            <p className="txt-general">
                React components receive data and return what should appear on the screen.
                You can pass them new data in response to an interaction, like when the user types into an input.
                React will then update the screen to match the new data.
            </p>

            <div className="video">
                <Code />
                <div className="right visual-section">
                    <p className="quantity-videos">{quantity} videos</p>
                    <Search />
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
                You don’t have to build your whole page in React. Add React to your existing HTML page, and render interactive React components anywhere on it.
            </p>
        </div>
    );
};

export default Section3;
