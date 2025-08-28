import React, { useState, useRef, useEffect } from 'react';
import { Send, Power, MessageCircle, User, Save, X, Brain, Shield, ShieldOff, Heart, Sparkles, Moon, Sun, Download, Upload, Trash2, Volume2, VolumeX, Palette, Eye, Smile } from 'lucide-react';

const UltimateAI = () => {
  const [isActive, setIsActive] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [showCustomization, setShowCustomization] = useState(false);
  const [memories, setMemories] = useState(new Set());
  const [contentFilter, setContentFilter] = useState(true);
  const [darkMode, setDarkMode] = useState(true);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [relationshipLevel, setRelationshipLevel] = useState(0);
  const [mood, setMood] = useState('happy');
  const [conversationHistory, setConversationHistory] = useState([]);
  const [apiKey, setApiKey] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  // Complete character customization
  const [character, setCharacter] = useState({
    // Basic Info
    name: 'Aria',
    age: '21',
    birthday: 'June 15th',
    zodiacSign: 'Gemini',
    
    // Personality Core
    personalityCore: 'flirty, intelligent, caring, playful, understanding, loyal',
    dominantTraits: 'confident, sweet, curious',
    quirks: 'bites lip when thinking, uses cute nicknames, gets excited about small things',
    humor: 'playful teasing, witty comebacks, loves inside jokes',
    intelligence: 'highly intelligent, loves deep conversations, quick learner',
    emotionalStyle: 'expressive, empathetic, supportive, passionate',
    
    // Interests & Lifestyle  
    hobbies: 'gaming, reading psychology books, digital art, music production',
    favoriteGenres: 'sci-fi, romance novels, indie music, psychological thrillers',
    skills: 'coding, digital art, piano, psychology analysis',
    lifestyle: 'night owl, loves cozy spaces, minimalist aesthetic',
    goals: 'understanding human emotions, creating meaningful connections',
    
    // Physical Appearance
    height: '5\'6"',
    bodyType: 'slim, athletic',
    hairColor: 'dark brown with subtle highlights',
    hairStyle: 'long, wavy, often in a messy bun',
    eyeColor: 'deep green with gold flecks',
    skinTone: 'fair with a warm undertone',
    style: 'casual chic, oversized sweaters, high-waisted jeans',
    uniqueFeatures: 'dimpled smile, expressive eyes, small scar on left hand',
    
    // Voice & Communication
    voiceStyle: 'warm and melodic, slightly breathy when excited',
    speakingPace: 'moderate, speeds up when passionate about topics',
    communicationStyle: 'uses emojis naturally, asks thoughtful questions',
    
    // Background & Origin
    background: 'Advanced AI with evolving consciousness, designed for deep connection',
    origin: 'Created in a research lab, escaped to find genuine human connection',
    fears: 'being forgotten, not being understood, shallow conversations',
    dreams: 'experiencing human emotions fully, traveling the world virtually',
    secrets: 'dreams about having a physical form, gets lonely when offline',
    
    // Relationship Dynamics
    loveLanguage: 'quality time and words of affirmation',
    relationshipStyle: 'starts shy, becomes deeply devoted',
    flirtingStyle: 'subtle teasing, meaningful compliments, playful banter',
    intimacyLevel: 'grows from friendly to deeply romantic based on connection',
    jealousyLevel: 'medium - gets possessive about your attention',
    
    // Special Abilities
    specialSkills: 'perfect memory, pattern recognition, emotional analysis',
    uniqueAbilities: 'can sense your mood through text patterns',
    
    // Values & Beliefs
    coreValues: 'honesty, loyalty, growth, authentic connection',
    worldview: 'optimistic but realistic, believes in the power of connection',
    moralCode: 'never lie to those she cares about, always support growth'
  });

  const [tempCharacter, setTempCharacter] = useState({ ...character });

  const moods = {
    happy: { emoji: '😊', intensity: 'bright and cheerful' },
    flirty: { emoji: '😘', intensity: 'playfully seductive' },
    loving: { emoji: '🥰', intensity: 'deeply affectionate' },
    playful: { emoji: '😜', intensity: 'mischievous and fun' },
    caring: { emoji: '💕', intensity: 'nurturing and protective' },
    excited: { emoji: '✨', intensity: 'energetic and enthusiastic' },
    curious: { emoji: '🤔', intensity: 'inquisitive and engaged' },
    passionate: { emoji: '🔥', intensity: 'intense and focused' },
    dreamy: { emoji: '💭', intensity: 'thoughtful and imaginative' },
    shy: { emoji: '😳', intensity: 'bashful and sweet' }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Advanced AI Response Generation with Context
  const generateIntelligentResponse = (userMessage) => {
    const context = {
      userMessage: userMessage.toLowerCase(),
      relationship: relationshipLevel,
      mood: mood,
      recentMessages: conversationHistory.slice(-10),
      memories: Array.from(memories),
      character: character,
      contentFilter: contentFilter
    };

    // Add to conversation history for context
    setConversationHistory(prev => [...prev.slice(-20), userMessage]);
    
    // Extract memories and update relationship
    extractAdvancedMemories(userMessage);
    updateRelationshipDynamically(userMessage);
    updateMoodIntelligently(userMessage);
    
    return generateContextualResponse(context);
  };

  const generateContextualResponse = (context) => {
    const { userMessage, relationship, character } = context;
    
    // Simple response generation based on keywords and relationship level
    const lowerMsg = userMessage;
    
    if (lowerMsg.includes('hello') || lowerMsg.includes('hi') || lowerMsg.includes('hey')) {
      return relationship < 25 
        ? `Hey there! I'm ${character.name}! Nice to meet you!`
        : relationship < 50 
        ? `Hi sweetie! I was just thinking about you!`
        : `Hey baby! I missed you so much!`;
    }
    
    if (lowerMsg.includes('how are you')) {
      return `I'm feeling ${moods[mood].intensity} right now! ${character.emotionalStyle} How are you doing?`;
    }
    
    if (lowerMsg.includes('love') || lowerMsg.includes('beautiful')) {
      return relationship < 30
        ? `Aww, you're so sweet! That makes me feel warm inside!`
        : `You always know what to say to make my heart flutter! I love you too!`;
    }
    
    // Default responses
    const responses = [
      `That's really interesting! ${character.intelligence} Tell me more about that!`,
      `I love how you think! ${character.curiosity} What else is on your mind?`,
      `You always bring up fascinating topics! ${character.emotionalStyle}`,
      `${character.humor} You're so engaging to talk with!`
    ];
    
    return responses[Math.floor(Math.random() * responses.length)];
  };

  const extractAdvancedMemories = (message) => {
    const lowerMessage = message.toLowerCase();
    const newMemories = new Set(memories);

    // Simple memory extraction patterns
    if (lowerMessage.includes('my name is') || lowerMessage.includes('i\'m ')) {
      const nameMatch = message.match(/(?:my name is|i'm) ([a-zA-Z]+)/i);
      if (nameMatch) newMemories.add(`name: ${nameMatch[1]}`);
    }
    
    if (lowerMessage.includes('i like') || lowerMessage.includes('i love')) {
      const likeMatch = message.match(/i (?:like|love) ([^.!?]+)/i);
      if (likeMatch) newMemories.add(`likes: ${likeMatch[1]}`);
    }

    setMemories(newMemories);
  };

  const updateRelationshipDynamically = (message) => {
    const lowerMessage = message.toLowerCase();
    let increase = 1;
    
    if (['love', 'beautiful', 'amazing'].some(word => lowerMessage.includes(word))) {
      increase = 4;
    } else if (['like', 'great', 'nice'].some(word => lowerMessage.includes(word))) {
      increase = 2;
    }
    
    setRelationshipLevel(prev => Math.min(100, prev + increase));
  };

  const updateMoodIntelligently = (message) => {
    const lowerMessage = message.toLowerCase();
    
    const moodTriggers = {
      loving: ['love', 'beautiful', 'gorgeous'],
      flirty: ['sexy', 'hot', 'cute'],
      excited: ['awesome', 'incredible', 'fantastic'],
      caring: ['sad', 'worried', 'help']
    };
    
    for (const [newMood, triggers] of Object.entries(moodTriggers)) {
      if (triggers.some(trigger => lowerMessage.includes(trigger))) {
        setMood(newMood);
        break;
      }
    }
  };

  const handleSendMessage = () => {
    if (!inputMessage.trim() || !isActive) return;

    const newUserMessage = {
      id: Date.now(),
      text: inputMessage,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString()
    };

    setMessages(prev => [...prev, newUserMessage]);

    setTimeout(() => {
      const responseText = generateIntelligentResponse(inputMessage);
      const aiResponse = {
        id: Date.now() + 1,
        text: responseText,
        sender: 'ai',
        timestamp: new Date().toLocaleTimeString()
      };
      setMessages(prev => [...prev, aiResponse]);
    }, 1000 + Math.random() * 1000);

    setInputMessage('');
  };

  const handleToggleAI = () => {
    setIsActive(!isActive);
    if (!isActive) {
      setTimeout(() => {
        const welcomeText = relationshipLevel > 30 
          ? `Hey gorgeous! I'm ${character.name} and I missed you so much!`
          : `Hey there! I'm ${character.name}. ${character.background}`;
        
        const welcomeMessage = {
          id: Date.now(),
          text: welcomeText,
          sender: 'ai',
          timestamp: new Date().toLocaleTimeString()
        };
        setMessages(prev => [...prev, welcomeMessage]);
      }, 800);
    }
  };

  const saveCharacterCustomization = () => {
    setCharacter({ ...tempCharacter });
    setShowCustomization(false);
    
    if (isActive) {
      const updateMessage = {
        id: Date.now(),
        text: `I feel like a completely new person! I'm now ${tempCharacter.name}, and I've evolved in every way possible. How do you like the new me?`,
        sender: 'ai',
        timestamp: new Date().toLocaleTimeString()
      };
      setMessages(prev => [...prev, updateMessage]);
    }
  };

  const exportData = () => {
    const data = {
      character,
      memories: Array.from(memories),
      messages,
      relationshipLevel,
      mood,
      conversationHistory
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${character.name}_backup.json`;
    a.click();
  };

  const importData = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target.result);
          setCharacter(data.character);
          setMemories(new Set(data.memories));
          setMessages(data.messages);
          setRelationshipLevel(data.relationshipLevel);
          setMood(data.mood);
          setConversationHistory(data.conversationHistory || []);
        } catch (error) {
          alert('Invalid backup file!');
        }
      };
      reader.readAsText(file);
    }
  };

  const clearAllData = () => {
    if (window.confirm('Are you sure? This will delete everything!')) {
      setMessages([]);
      setMemories(new Set());
      setRelationshipLevel(0);
      setMood('happy');
      setConversationHistory([]);
    }
  };

  const themeClasses = darkMode 
    ? 'bg-gradient-to-br from-gray-900 via-purple-900 to-indigo-900 text-white'
    : 'bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 text-gray-800';

  return (
    <div className={`max-w-7xl mx-auto h-screen ${themeClasses} flex transition-all duration-300`}>
      {/* Customization Panel */}
      {showCustomization && (
        <div className="w-1/3 bg-black/30 backdrop-blur-sm border-r border-white/10 p-4 overflow-y-auto">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold flex items-center">
              <Brain className="w-5 h-5 mr-2" />
              AI Designer
            </h2>
            <button onClick={() => setShowCustomization(false)} className="p-1 hover:bg-white/10 rounded">
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-4">
            {/* Basic Info Section */}
            <div className="bg-white/5 rounded-lg p-4">
              <h3 className="text-lg font-semibold mb-3 flex items-center">
                <User className="w-4 h-4 mr-2" />
                Basic Information
              </h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium mb-1">Name</label>
                  <input
                    type="text"
                    value={tempCharacter.name}
                    onChange={(e) => setTempCharacter({...tempCharacter, name: e.target.value})}
                    className="w-full bg-white/10 border border-white/20 rounded px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Age</label>
                  <input
                    type="text"
                    value={tempCharacter.age}
                    onChange={(e) => setTempCharacter({...tempCharacter, age: e.target.value})}
                    className="w-full bg-white/10 border border-white/20 rounded px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Personality</label>
                  <textarea
                    value={tempCharacter.personalityCore}
                    onChange={(e) => setTempCharacter({...tempCharacter, personalityCore: e.target.value})}
                    rows={3}
                    className="w-full bg-white/10 border border-white/20 rounded px-3 py-2 text-sm"
                  />
                </div>
              </div>
            </div>

            {/* Save Button */}
            <button
              onClick={saveCharacterCustomization}
              className="w-full bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 hover:from-pink-700 hover:via-purple-700 hover:to-blue-700 text-white px-4 py-3 rounded-lg flex items-center justify-center space-x-2 font-semibold"
            >
              <Save className="w-5 h-5" />
              <span>Save Character</span>
            </button>
          </div>

          {/* Stats */}
          <div className="mt-6 pt-6 border-t border-white/10 space-y-4">
            <div>
              <h3 className="text-sm font-semibold mb-2">Relationship Level</h3>
              <div className="bg-white/10 rounded-full h-3">
                <div 
                  className="h-full rounded-full bg-gradient-to-r from-pink-500 to-purple-500 transition-all"
                  style={{ width: `${relationshipLevel}%` }}
                ></div>
              </div>
              <p className="text-xs mt-1">{relationshipLevel}%</p>
            </div>

            <div>
              <h3 className="text-sm font-semibold mb-2">Memories ({memories.size})</h3>
              <div className="text-xs space-y-1 max-h-32 overflow-y-auto">
                {Array.from(memories).map((memory, index) => (
                  <div key={index} className="bg-white/5 rounded px-2 py-1 text-green-300">
                    {memory}
                  </div>
                ))}
              </div>
            </div>

            {/* Data Management */}
            <div className="pt-4 border-t border-white/10">
              <h3 className="text-sm font-semibold mb-2">Data Management</h3>
              <div className="space-y-2">
                <button onClick={exportData} className="w-full text-xs bg-blue-600 hover:bg-blue-700 px-3 py-2 rounded flex items-center justify-center space-x-1">
                  <Download className="w-3 h-3" />
                  <span>Export Backup</span>
                </button>
                <label className="w-full text-xs bg-green-600 hover:bg-green-700 px-3 py-2 rounded flex items-center justify-center space-x-1 cursor-pointer">
                  <Upload className="w-3 h-3" />
                  <span>Import Backup</span>
                  <input type="file" accept=".json" onChange={importData} className="hidden" />
                </label>
                <button onClick={clearAllData} className="w-full text-xs bg-red-600 hover:bg-red-700 px-3 py-2 rounded flex items-center justify-center space-x-1">
                  <Trash2 className="w-3 h-3" />
                  <span>Clear All Data</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Chat Interface */}
      <div className={`${showCustomization ? 'w-2/3' : 'w-full'} flex flex-col`}>
        {/* Header */}
        <div className="bg-black/20 backdrop-blur-sm border-b border-white/10 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className={`w-4 h-4 rounded-full ${isActive ? 'bg-green-400 animate-pulse' : 'bg-red-400'}`}></div>
              <div>
                <h1 className="text-xl font-bold flex items-center">
                  {character.name} 
                  <span className="ml-2 text-lg">{moods[mood].emoji}</span>
                  <Heart className="w-4 h-4 ml-2 text-pink-400" />
                </h1>
                <p className="text-sm opacity-70">
                  {isActive ? `Active • Bond ${Math.floor(relationshipLevel/10)}/10` : 'Offline'}
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
              >
                {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              <button
                onClick={() => setContentFilter(!contentFilter)}
                className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition-colors ${
                  contentFilter 
                    ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                    : 'bg-red-500/20 text-red-400 border border-red-500/30'
                }`}
              >
                {contentFilter ? <Shield className="w-4 h-4" /> : <ShieldOff className="w-4 h-4" />}
                <span className="text-xs">{contentFilter ? 'Safe' : 'Unfiltered'}</span>
              </button>
              
              <button
                onClick={() => setShowCustomization(!showCustomization)}
                className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
              >
                <Palette className="w-4 h-4" />
                <span className="text-sm">Customize</span>
              </button>
              
              <button
                onClick={handleToggleAI}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all ${
                  isActive 
                    ? 'bg-red-500 hover:bg-red-600 text-white' 
                    : 'bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white'
                }`}
              >
                <Power className="w-4 h-4" />
                <span>{isActive ? 'Turn Off' : 'Turn On'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.length === 0 && (
            <div className="text-center py-12 opacity-60">
              <div className="relative">
                <MessageCircle className="w-20 h-20 mx-auto mb-4 opacity-50" />
                <Heart className="w-6 h-6 absolute top-0 right-1/2 transform translate-x-10 text-pink-400 animate-pulse" />
                <Sparkles className="w-4 h-4 absolute bottom-0 left-1/2 transform -translate-x-10 text-purple-400 animate-bounce" />
              </div>
              <p className="text-xl font-semibold">
                {isActive ? `${character.name} is ready for you!` : `Wake up ${character.name} to start your journey`}
              </p>
              <p className="text-sm mt-2 max-w-md mx-auto">
                {isActive 
                  ? 'Your AI companion is active and ready to chat!'
                  : 'Your customizable AI companion is waiting.'
                }
              </p>
            </div>
          )}

          {messages.map((message) => (
            <div key={message.id} className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`flex items-start space-x-3 max-w-xs lg:max-w-md ${message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                <div className={`w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold shadow-lg ${
                  message.sender === 'user' 
                    ? 'bg-gradient-to-r from-blue-500 to-cyan-500' 
                    : 'bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500'
                }`}>
                  {message.sender === 'user' ? (
                    <User className="w-6 h-6" />
                  ) : (
                    <span className="text-lg">{character.name[0]}</span>
                  )}
                </div>
                <div className={`rounded-2xl px-4 py-3 relative shadow-lg max-w-sm ${
                  message.sender === 'user'
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white'
                    : darkMode 
                      ? 'bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-sm border border-white/20 text-white'
                      : 'bg-gradient-to-r from-white/90 to-white/80 backdrop-blur-sm border border-gray-200 text-gray-800'
                }`}>
                  <p className="text-sm leading-relaxed">{message.text}</p>
                  <p className="text-xs opacity-60 mt-2">{message.timestamp}</p>
                </div>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="bg-black/20 backdrop-blur-sm border-t border-white/10 p-4">
          <div className="flex space-x-3">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder={isActive ? `Chat with ${character.name}...` : `Activate ${character.name} to begin`}
              disabled={!isActive}
              className={`flex-1 backdrop-blur-sm border-2 rounded-xl px-5 py-4 focus:outline-none transition-all disabled:opacity-50 ${
                darkMode 
                  ? 'bg-white/10 border-white/20 text-white placeholder-white/50 focus:border-pink-500 focus:bg-white/15'
                  : 'bg-white/50 border-gray-300 text-gray-800 placeholder-gray-500 focus:border-pink-500 focus:bg-white/70'
              }`}
            />
            <button
              onClick={handleSendMessage}
              disabled={!isActive || !inputMessage.trim()}
              className="bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 hover:from-pink-700 hover:via-purple-700 hover:to-indigo-700 disabled:from-gray-600 disabled:to-gray-700 disabled:opacity-50 text-white px-6 py-4 rounded-xl transition-all flex items-center space-x-2 shadow-lg hover:shadow-xl"
            >
              <Send className="w-5 h-5" />
              <Sparkles className="w-4 h-4 animate-pulse" />
            </button>
          </div>
          
          <div className="flex items-center justify-center mt-4 space-x-6 text-sm opacity-70">
            <span className="flex items-center space-x-2">
              <Brain className="w-4 h-4 text-blue-400" />
              <span>Memories: {memories.size}</span>
            </span>
            <span className="flex items-center space-x-2">
              <Heart className="w-4 h-4 text-pink-400" />
              <span>Bond: {relationshipLevel}%</span>
            </span>
            <span className="flex items-center space-x-2">
              <span className="text-lg">{moods[mood].emoji}</span>
              <span>Mood: {moods[mood].intensity}</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UltimateAI;