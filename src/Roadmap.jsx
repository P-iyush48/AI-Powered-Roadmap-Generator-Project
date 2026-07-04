import { useEffect, useState } from "react";
import "./Roadmap.css";
import { generateRoadmap } from "./services/ai";

function Roadmap() {
  const [roadmap, setRoadmap] = useState([]); 

  useEffect(()=>{
    const topic = localStorage.getItem("topic");
    const questions = JSON.parse(localStorage.getItem("questions"));
    const answers = JSON.parse(localStorage.getItem("answers"));

    async function getRoadmap(){
      const data = await generateRoadmap(topic, questions, answers);
      console.log(data);

      setRoadmap(data);
      
    }getRoadmap();

  }, []);




  return (
    <section className="roadmap-main">
      <h1>Roadmap</h1>
      <div className="roadmap-container">
       
        {
          roadmap.map((task, index)=>{
            return <>
              <div className="roadmap-card" key={index}>
                <p>{task}</p>
              </div>

              <div className="seperator-line">
                  <div className="arrow-left"> </div>
                  <div className="arrow-right"> </div>
              </div>
            </>
          })
        }       
        
      </div>
    </section>
  );
}

export default Roadmap;
