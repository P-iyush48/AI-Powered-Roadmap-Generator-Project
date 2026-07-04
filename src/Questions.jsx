import { useEffect, useState } from 'react';
import './Questions.css';
import { useNavigate } from 'react-router-dom';


function Questions() {
    const [questions, setQuestions] = useState([]);     //state for storing the question
    const [answer, setAnswer] = useState([]);
    const navigate = useNavigate();

    useEffect(()=>{     // useEffect use here to load the page at once time it means api responsed the questions (data) only one time, when user click on the gene..road..btn in home page.
        const data = JSON.parse(localStorage.getItem("questions")); // get questions using getItem() method from localStorage and parsing them.
        setQuestions(data);

        setAnswer(new Array(data.length).fill(""));  // here we are creating an array of empty string with same length  questions array and stored in setAnswer(). This will be used to store the user's answers to the questions.

    }, []);

    function handleGenerateRoadmap(){
        localStorage.setItem("answers",JSON.stringify(answer));
        navigate("/roadmap");
    }


    return (
        <div className="questions-main">
            <h1>Answer the Below Questions to Generate Roadmap</h1>
            <div className="questions-container">
                {
                        questions.map((question,index)=>{
                            return <div className="question-card" key={index}>
                                <p className="question-title">{question}</p>
                                <input type="text" className="question-input" value={answer[index]} onChange={(e)=>{
                                    const temp = [...answer];   // copying the answer array in temp variable.
                                    temp[index] = e.target.value;  // updating the value of the answer at the current index with the value entered by the user in the input field.
                                    setAnswer(temp);  // setting the updated answer array to the answer state.
                                }} />
                            </div>
                        } )
                   }
                <button className="generate-roadmap-btn" onClick={handleGenerateRoadmap}>Generate Roadmap</button>
            </div>
        
        </div>
    )
}
export default Questions;
