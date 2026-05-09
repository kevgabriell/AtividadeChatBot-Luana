const suggestions = {
    "c": "A Linguagem C é uma linguagem de programação compilada, estruturada, imperativa e procedural, criada em 1972 por Dennis Ritchie no Bell Labs para o desenvolvimento do sistema operacional Unix.  Ela é caracterizada por ser uma linguagem de nível intermediário, combinando recursos de alto nível com acesso direto à memória e hardware, sendo extremamente portável e influente, servindo de base para linguagens como C++, Java e Python. ",
    "java": "Java é uma linguagem de programação orientada a objetos, de alto nível e fortemente tipada, criada em 1995 pela Sun Microsystems (atual Oracle) com o princípio \"write once, run anywhere\".  Sua principal característica é a portabilidade: o código é compilado em bytecode, que é executado pela Java Virtual Machine (JVM), permitindo que as aplicações rodem em qualquer sistema operacional sem necessidade de reescrita. ",
    "python": "Python é uma linguagem de programação de alto nível, interpretada, orientada a objetos e multiparadigma, criada por Guido van Rossum e lançada oficialmente em 1991.  Seu nome deriva do grupo humorístico Monty Python e não do réptil píton. A linguagem foi projetada com a filosofia de priorizar a legibilidade do código e a simplicidade sintática, utilizando recuos (indentação) para definir blocos de código em vez de chaves ou ponto e vírgula, o que a torna acessível para iniciantes e eficiente para desenvolvedores experientes.",
    "javascript": "JavaScript (ou JS) é uma linguagem de programação interpretada, de tipagem dinâmica e multiparadigma (suportando orientação a objetos baseada em protótipos, funcional e imperativa).  Criada em 1995 por Brendan Eich para a Netscape, é uma das três tecnologias fundamentais da Web, ao lado de HTML e CSS. ",
    "php": "PHP (acrônimo recursivo para PHP: Hypertext Preprocessor) é uma linguagem de script open source, interpretada e gratuita, criada em 1995 por Rasmus Lerdorf.  Originalmente desenvolvida para gerar conteúdo dinâmico na web, ela atua predominantemente no lado do servidor (back-end), permitindo a integração direta de código com HTML para criar sites e aplicações web dinâmicas. "
};

function getProgrammingSuggestion(message) {
    for (let language in suggestions) {
        if (message.includes(language)) {
            return suggestions[language];
        }
    }
    return "Desculpe, não entendi. Tente mencionar uma linguagem de programação como C, Java, Python, JavaScript ou PHP.";
}

function displayMessage(sender, text) {
    const chatBox = document.getElementById('chat-box');
    const messageDiv = document.createElement('div');
    const senderSpan = document.createElement('strong');
    senderSpan.textContent = sender;
    messageDiv.appendChild(senderSpan);
    messageDiv.appendChild(document.createTextNode(': ' + text));
    chatBox.appendChild(messageDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function displayTypingMessage(sender, text, callback) {
    const chatBox = document.getElementById('chat-box');
    const messageDiv = document.createElement('div');
    const senderSpan = document.createElement('strong');
    const textSpan = document.createElement('span');

    senderSpan.textContent = sender;
    textSpan.textContent = ': ';

    messageDiv.appendChild(senderSpan);
    messageDiv.appendChild(textSpan);
    chatBox.appendChild(messageDiv);

    let index = 0;
    const typingSpeed = 30; // ms por caractere

    function typeNextChar() {
        if (index < text.length) {
            textSpan.textContent += text.charAt(index);
            index += 1;
            chatBox.scrollTop = chatBox.scrollHeight;
            setTimeout(typeNextChar, typingSpeed);
        } else if (typeof callback === 'function') {
            callback();
        }
    }

    typeNextChar();
}

document.addEventListener('DOMContentLoaded', function() {
    const sendButton = document.getElementById('send-button');
    const userInput = document.getElementById('user-input');
    
    function sendMessage() {
        const message = userInput.value.trim().toLowerCase();
        
        if (message === '') {
            return;
        }
        
        const response = getProgrammingSuggestion(message);
        displayMessage('Você', message);
        displayTypingMessage('Eng Bot', response);
        
        userInput.value = '';
        userInput.focus();
    }
    
    sendButton.addEventListener('click', sendMessage);
    
    userInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
});