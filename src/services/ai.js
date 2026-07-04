async function callAI(prompt) {
  const response = await fetch(
    "https://api.groq.com/openai/v1/chat/completions",
    {
      method: "POST",
      headers: {
        Authorization:
          "Bearer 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",
          "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
      }),
    },
  );
  //API key:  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

  const data = await response.json();

//   console.log(data);
//*  console.log(data?.choices[0]?.message?.content);  
  //data?.choices[0]?.message?.content is used to access the content of the first message in the choices array, which is the response from the AI model. 
  // The optional chaining operator (?.) is used to safely access nested properties without causing an error if any part of the chain is undefined or null.  

  return data?.choices[0]?.message?.content;
}


async function generateQuestions(topic) {
    let prompt = `
    You are an AI roadmap generator.

    Your task is to first ask questions to understand the user's background and goals
    before creating a learning roadmap.

    Topic:
    """${topic}"""

    Instructions (VERY IMPORTANT):
    - Generate ONLY 5 to 7 questions.
    - Questions must help understand:
    - user's current level
    - time availability
    - learning goal
    - preferred learning style
    - constraints (college/job/projects)
    - Response MUST be a valid JSON array of strings.
    - Do NOT add any explanation, heading, or extra text.
    - Do NOT wrap the response in markdown.
    - Output format must be exactly like this:

    ["Question 1","Question 2","Question 3"]

    Now generate the questions.
    `;

    const questions = await callAI(prompt); //Passing the prompt to the callAI function and getting the response in questions variable.
    
    return JSON.parse(questions);   
}


async function generateRoadmap(topic, questions, answers) {
    let prompt = `
You are an AI roadmap generator.

Your task is to create a clear, practical, and followable learning roadmap.

Topic:
"""${topic}"""

User answers to previously asked questions: ${questions}
and given the follwing answers to them"""${answers}"""

Instructions (VERY IMPORTANT):
- Generate a step-by-step learning roadmap tailored to the user's answers.
- Steps should be ordered from beginner to advanced.
- Keep steps practical and actionable.
- Response MUST be a valid JSON array of strings.
- Do NOT add any explanation, heading, or extra text.
- Do NOT wrap the response in markdown.
- Output format must be exactly like this:

["Step 1","Step 2","Step 3"]

Now generate the roadmap.
`;
    const roadmap = await callAI(prompt); //in callAi function we are passing the prompt with the topic, questions and answers to the AiI model and getting the response in roadmap variable. The response will return to the generateRoadmap function.

    localStorage.setItem("roadmap",JSON.stringify(roadmap));

    return JSON.parse(roadmap); // radmap variable is a string in JSON format, so we are parsing it to convert it into an array.

}



export { generateQuestions, generateRoadmap };
