import './Topblock.css'
const Topblock = () => {
    return (
        <div className="topBlock">
        <p className="top-txt">
            Join us for React Conf on Oct 7-8.       
         <a
          className="link"
          href="https://reactjs.org"
          target="_blank"
        >Learn React.</a>
        </p>
        </div>
    );
};

export default Topblock;