document.addEventListener('DOMContentLoaded', () => {
    const questionElement = document.getElementById('question');
    const answerInput = document.getElementById('answer-input');
    const checkBtn = document.getElementById('check-btn');
    const newExerciseBtn = document.getElementById('new-exercise-btn');
    const feedbackElement = document.getElementById('feedback');

    let correctAnswer;

    function generateExercise() {
        const num1 = Math.floor(Math.random() * 10) + 1;
        const num2 = Math.floor(Math.random() * 10) + 1;
        const operation = ['+', '-', '*'][Math.floor(Math.random() * 3)];
        
        let questionText = '';
        let result;

        switch (operation) {
            case '+':
                questionText = `${num1} + ${num2} = ?`;
                result = num1 + num2;
                break;
            case '-':
                questionText = `${num1} - ${num2} = ?`;
                result = num1 - num2;
                break;
            case '*':
                questionText = `${num1} * ${num2} = ?`;
                result = num1 * num2;
                break;
        }

        questionElement.textContent = questionText;
        correctAnswer = result;
        answerInput.value = '';
        feedbackElement.textContent = '';
        answerInput.focus();
    }

    function checkAnswer() {
        const userAnswer = parseInt(answerInput.value);
        if (isNaN(userAnswer)) {
            feedbackElement.textContent = "Por favor, digite um número.";
            feedbackElement.className = 'incorrect';
            return;
        }

        if (userAnswer === correctAnswer) {
            feedbackElement.textContent = "Correto! 🎉";
            feedbackElement.className = 'correct';
        } else {
            feedbackElement.textContent = `Errado. A resposta correta é ${correctAnswer}.`;
            feedbackElement.className = 'incorrect';
        }
    }

    checkBtn.addEventListener('click', checkAnswer);
    newExerciseBtn.addEventListener('click', generateExercise);
    
    answerInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            checkAnswer();
        }
    });

    // Gera o primeiro exercício ao carregar a página
    generateExercise();
});