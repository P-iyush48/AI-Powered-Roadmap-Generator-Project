import { useState } from "react";
import { useNavigate } from "react-router-dom";
// import CallAi funciton:
import { generateQuestions } from "./services/ai";

function Home() {
  const [topic, setTopic] = useState("");

  const navigate = useNavigate();


  // handleClick function is an asynchronous function it run, when user clicks on the "Generate Roadmap" button. It generates questions based on the user's input topic, stores them in local storage, and navigates to the "/questions" page to display those questions. 
  
  async function handleClick() {
    const questions = await generateQuestions(topic);
    console.log(questions);
    
    //! returns string array of questions related. like -> "[1,2,3,4,..]";
    //* After getting the questions from generateQuestions function, we are parsing the string array to json array using JSON.parse(questions) and returning in the generateQuestions function. So here we will get the questions in json array format. like -> [1,2,3,4,...] 

    localStorage.setItem("questions", JSON.stringify(questions));
    localStorage.setItem("topic", topic);

    navigate("/questions"); // it triggers navigation to the questions page, when user clicks on the "Generate Roadmap" button. The questions page will display the questions generated based on the user's input topic.
  }


  return (
    <main>
      <div className="top-section">
        <h1>AI Powered Roadmap Genrator</h1>
        <section className="topic-input-container">
          <div className="topic-input">
            <h2>Enter topic that you want to learn</h2>
            <input
              type="text"
              placeholder="E.g. Machine Learning"
              value={topic}
              onChange={(e) => {
                setTopic(e.target.value);
              }}
            />
            <button onClick={handleClick}>Generate Roadmap</button>
          </div>
        </section>
      </div>
    </main>
  );
}

export default Home;
