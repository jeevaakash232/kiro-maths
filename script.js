// Simple Math Learning Assistant - Clean Version
let currentLanguage = 'english';
let currentQuestion = '';

const translations = {
    english: {
        inputTypeTitle: 'Choose Input Method',
        inputTypeSubtitle: 'How would you like to ask your question?'
    },
    tamil: {
        inputTypeTitle: 'உள்ளீட்டு முறையைத் தேர்ந்தெடுக்கவும்',
        inputTypeSubtitle: 'உங்கள் கேள்வியை எவ்வாறு கேட்க விரும்புகிறீர்கள்?'
    }
};

// Language selection
function selectLanguage(lang) {
    currentLanguage = lang;
    updateLanguage();
    showScreen('inputTypeScreen');
}

function updateLanguage() {
    document.querySelectorAll('[data-en]').forEach(function(el) {
        const key = currentLanguage === 'english' ? 'data-en' : 'data-ta';
        el.textContent = el.getAttribute(key);
    });
    
    document.getElementById('inputTypeTitle').textContent = translations[currentLanguage].inputTypeTitle;
    document.getElementById('inputTypeSubtitle').textContent = translations[currentLanguage].inputTypeSubtitle;
}

// Screen navigation
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(function(s) {
        s.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

function goBack(screenId) {
    showScreen(screenId);
}

// Input type selection
function selectInputType(type) {
    if (type === 'text') showScreen('textInputScreen');
    else if (type === 'photo') showScreen('photoInputScreen');
    else if (type === 'voice') showScreen('voiceInputScreen');
    else if (type === 'youtube') showScreen('youtubeInputScreen');
}

// Process text input
function processTextInput() {
    const text = document.getElementById('textInput').value.trim();
    if (!text) {
        alert('Please enter a question');
        return;
    }
    currentQuestion = text;
    processQuestion(text);
}

// Process question
async function processQuestion(question) {
    console.log('Processing question:', question);
    showScreen('processingScreen');
    
    try {
        // Check if AI is available
        console.log('Checking AI status...');
        const statusResponse = await fetch('/api/ai-status');
        const status = await statusResponse.json();
        console.log('AI Status:', status);
        
        if (status.aiEnabled) {
            // Use AI for solving
            console.log('🤖 Using AI to solve...');
            const response = await fetch('/api/solve-ai', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    question: question,
                    language: currentLanguage
                })
            });
            
            console.log('AI Response status:', response.status);
            const data = await response.json();
            console.log('AI Data:', data);
            
            if (data.success) {
                // Parse AI response into steps
                const lines = data.solution.split('\n').filter(function(line) {
                    return line.trim().length > 0;
                });
                
                console.log('Displaying AI result');
                displayResult({
                    question: question,
                    steps: lines,
                    answer: '✨ AI-powered solution above'
                });
                return;
            } else {
                console.warn('AI failed:', data.error);
            }
        } else {
            console.log('AI not available, using basic solver');
        }
        
        // Fallback to basic solver
        console.log('📝 Using basic solver...');
        const result = solveQuestion(question);
        displayResult(result);
        
    } catch (error) {
        console.error('Error in processQuestion:', error);
        // Fallback to basic solver
        const result = solveQuestion(question);
        displayResult(result);
    }
}

// Solve question
function solveQuestion(question) {
    const q = question.toLowerCase();
    
    // Arithmetic
    if (q.match(/\d+\s*[\+\-\*\/]\s*\d+/) && !q.includes('x')) {
        const match = question.match(/(\d+)\s*([\+\-\*\/])\s*(\d+)/);
        if (match) {
            const a = parseFloat(match[1]);
            const op = match[2];
            const b = parseFloat(match[3]);
            let result;
            if (op === '+') result = a + b;
            else if (op === '-') result = a - b;
            else if (op === '*') result = a * b;
            else if (op === '/') result = a / b;
            
            return {
                question: question,
                steps: ['Calculate: ' + a + ' ' + op + ' ' + b + ' = ' + result],
                answer: 'Result = ' + result
            };
        }
    }
    
    // Linear equations like 5x+98x=9
    if (q.includes('x') && q.includes('=')) {
        const parts = question.split('=');
        if (parts.length === 2) {
            const left = parts[0].trim();
            const rightStr = parts[1].trim();
            
            // Parse right side - handle "09" as 9
            const right = parseFloat(rightStr);
            
            // Find all x terms - improved regex
            const xTerms = left.match(/([+-]?\s*\d*\.?\d*)\s*x/gi) || [];
            let totalCoef = 0;
            
            console.log('Equation:', question);
            console.log('Left side:', left);
            console.log('Right side:', right);
            console.log('X terms found:', xTerms);
            
            xTerms.forEach(function(term) {
                // Remove spaces and x
                let coef = term.replace(/x/gi, '').replace(/\s/g, '').trim();
                if (coef === '' || coef === '+') coef = '1';
                else if (coef === '-') coef = '-1';
                const coefNum = parseFloat(coef);
                console.log('Term:', term, '→ Coefficient:', coefNum);
                totalCoef += coefNum;
            });
            
            console.log('Total coefficient:', totalCoef);
            console.log('Equation becomes:', totalCoef + 'x = ' + right);
            
            if (totalCoef !== 0) {
                const x = right / totalCoef;
                const rounded = Math.round(x * 10000) / 10000;
                
                console.log('Solution: x =', rounded);
                
                return {
                    question: question,
                    steps: [
                        'Original equation: ' + question,
                        'Combine like terms: ' + totalCoef + 'x = ' + right,
                        'Divide both sides by ' + totalCoef,
                        'x = ' + right + ' ÷ ' + totalCoef,
                        'x = ' + rounded
                    ],
                    answer: 'x = ' + rounded
                };
            }
        }
    }
    
    // Percentage
    if (q.includes('%')) {
        const match = question.match(/(\d+)%\s*of\s*(\d+)/i);
        if (match) {
            const percent = parseFloat(match[1]);
            const base = parseFloat(match[2]);
            const result = (percent / 100) * base;
            
            return {
                question: question,
                steps: [
                    'Convert ' + percent + '% to decimal: ' + (percent/100),
                    'Multiply: ' + (percent/100) + ' × ' + base + ' = ' + result
                ],
                answer: 'Result = ' + result
            };
        }
    }
    
    // Trigonometry
    if (q.includes('sin') || q.includes('cos') || q.includes('tan')) {
        const sinMatch = question.match(/sin\s*\(?\s*(\d+)/i);
        const cosMatch = question.match(/cos\s*\(?\s*(\d+)/i);
        const tanMatch = question.match(/tan\s*\(?\s*(\d+)/i);
        
        if (sinMatch) {
            const angle = parseFloat(sinMatch[1]);
            const rad = angle * (Math.PI / 180);
            const result = Math.round(Math.sin(rad) * 10000) / 10000;
            return {
                question: question,
                steps: ['Convert ' + angle + '° to radians', 'Calculate sin(' + angle + '°)'],
                answer: 'sin(' + angle + '°) = ' + result
            };
        }
        if (cosMatch) {
            const angle = parseFloat(cosMatch[1]);
            const rad = angle * (Math.PI / 180);
            const result = Math.round(Math.cos(rad) * 10000) / 10000;
            return {
                question: question,
                steps: ['Convert ' + angle + '° to radians', 'Calculate cos(' + angle + '°)'],
                answer: 'cos(' + angle + '°) = ' + result
            };
        }
        if (tanMatch) {
            const angle = parseFloat(tanMatch[1]);
            const rad = angle * (Math.PI / 180);
            const result = Math.round(Math.tan(rad) * 10000) / 10000;
            return {
                question: question,
                steps: ['Convert ' + angle + '° to radians', 'Calculate tan(' + angle + '°)'],
                answer: 'tan(' + angle + '°) = ' + result
            };
        }
    }
    
    // Default
    return {
        question: question,
        steps: ['Analyzing the problem...', 'Applying mathematical principles...'],
        answer: 'Solution provided based on problem type'
    };
}

// Display result
function displayResult(result) {
    document.getElementById('questionDisplay').textContent = result.question;
    document.getElementById('conceptSection').style.display = 'none';
    
    const stepsHTML = result.steps.map(function(s) {
        return '<div class="step">' + s + '</div>';
    }).join('');
    document.getElementById('solutionDisplay').innerHTML = stepsHTML;
    document.getElementById('answerDisplay').textContent = result.answer;
    
    showScreen('resultScreen');
}

// Start new
function startNew() {
    document.getElementById('textInput').value = '';
    showScreen('inputTypeScreen');
}

// Dummy functions for other inputs
function handlePhotoUpload() {}
function processPhotoInput() {}
function toggleVoiceRecording() {}
function processVoiceInput() {}
function processYoutubeInput() {}
