// Groq AI Integration (FREE & FAST)
const Groq = require('groq-sdk');

// Read API key from environment variable
const API_KEY = process.env.GROQ_API_KEY || '';

let groq = null;

// Initialize Groq
async function initializeAI() {
    if (!API_KEY) {
        console.warn('⚠️  GROQ_API_KEY not found. AI features will be disabled.');
        console.warn('📝 To enable AI: Add GROQ_API_KEY to .env file');
        console.warn('🔗 Get key: https://console.groq.com/keys');
        return false;
    }
    
    try {
        groq = new Groq({
            apiKey: API_KEY
        });
        
        // Test the API with a simple request
        console.log('🧪 Testing Groq API...');
        await groq.chat.completions.create({
            model: "llama-3.3-70b-versatile",
            messages: [{ role: "user", content: "test" }],
            max_tokens: 5
        });
        
        console.log('✅ Groq AI initialized successfully!');
        console.log('⚡ Using Llama 3.3 70B (Fast & Free)');
        return true;
    } catch (error) {
        console.error('❌ Error initializing Groq:', error.message);
        return false;
    }
}

// Solve math problem with AI
async function solveWithAI(question, language) {
    if (!groq) {
        return null;
    }
    
    try {
        const systemPrompt = language === 'tamil'
            ? 'நீங்கள் ஒரு கணித ஆசிரியர். தெளிவான படிப்படியான விளக்கங்களுடன் கணித சிக்கல்களை தீர்க்கவும். ஒவ்வொரு படியையும் விரிவாக விளக்கவும்.'
            : 'You are a helpful math teacher. Solve math problems with clear step-by-step explanations. Show your work for each step.';
        
        const userPrompt = language === 'tamil'
            ? `இந்த கணித சிக்கலை தேர்வு வடிவத்தில் தீர்க்கவும்:\n\n${question}\n\nவடிவம்:\n1. கொடுக்கப்பட்டது:\n2. கண்டுபிடிக்க:\n3. தீர்வு:\n   படி 1: ...\n   படி 2: ...\n   படி 3: ...\n4. இறுதி பதில்:\n\nதெளிவான, எளிய படிகளைப் பயன்படுத்தவும்.`
            : `Solve this math problem in exam format:\n\n${question}\n\nFormat:\n1. Given:\n2. To Find:\n3. Solution:\n   Step 1: ...\n   Step 2: ...\n   Step 3: ...\n4. Final Answer:\n\nUse clear, simple steps suitable for exams.`;
        
        console.log('🤖 Asking Groq AI (Llama 3.3)...');
        
        const completion = await groq.chat.completions.create({
            model: "llama-3.3-70b-versatile",
            messages: [
                { role: "system", content: systemPrompt },
                { role: "user", content: userPrompt }
            ],
            temperature: 0.3,
            max_tokens: 1500,
            top_p: 1
        });
        
        const response = completion.choices[0].message.content;
        console.log('✅ AI response received');
        return response;
        
    } catch (error) {
        console.error('❌ AI Error:', error.message);
        
        if (error.message.includes('rate_limit')) {
            console.log('💡 Rate limit reached. Wait a moment and try again.');
        }
        
        return null;
    }
}

// Check if AI is available
function isAIAvailable() {
    return groq !== null;
}

module.exports = {
    initializeAI,
    solveWithAI,
    isAIAvailable
};
