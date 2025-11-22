class TypewriterPreloader {
    constructor() {
        this.phrases = [
            'Сбор вдохновения…',
            'Завершающие штрихи…'
        ];
        this.currentPhraseIndex = 0;
        this.currentCharIndex = 0;
        this.isDeleting = false;
        this.deleteEffect = 'glitch';
        this.typingSpeed = 80;
        this.deletingSpeed = 30;
        this.glitchChars = '!@#$%^&*()_+-=[]{}|;:,.<>?/~`';
        this.pauseBetweenPhrases = 1000;
        this.pauseAfterComplete = 400;
        this.pauseBeforeComplete = 1500;
        
        this.textElement = document.getElementById('typedText');
        this.progressBar = document.getElementById('progressBar');
        this.percentage = document.getElementById('percentage');
        this.preloader = document.getElementById('preloader');
        this.content = document.getElementById('content');
        
        this.progress = 0;
        this.isTypingComplete = false;
        this.isProgressComplete = false;
    }

    init() {
        this.type();
        this.updateProgress();
    }

    type() {
        if (this.isTypingComplete) return;

        const currentPhrase = this.phrases[this.currentPhraseIndex];
        
        if (!this.isDeleting && this.currentCharIndex < currentPhrase.length) {
            this.textElement.textContent = currentPhrase.substring(0, this.currentCharIndex + 1);
            this.currentCharIndex++;
            setTimeout(() => this.type(), this.typingSpeed);
        } 
        else if (!this.isDeleting && this.currentCharIndex === currentPhrase.length) {
            if (this.currentPhraseIndex === this.phrases.length - 1) {
                setTimeout(() => {
                    this.isTypingComplete = true;
                    this.checkCompletion();
                }, this.pauseBeforeComplete);
                return;
            }
            
            setTimeout(() => {
                this.isDeleting = true;
                this.type();
            }, this.pauseBetweenPhrases);
        }
        else if (this.isDeleting && this.currentCharIndex > 0) {
            if (Math.random() < 0.3) {
                const randomChar = this.glitchChars[Math.floor(Math.random() * this.glitchChars.length)];
                const text = currentPhrase.substring(0, this.currentCharIndex - 1) + randomChar;
                this.textElement.textContent = text;
                this.textElement.style.opacity = '0.7';
                setTimeout(() => {
                    this.textElement.style.opacity = '1';
                    this.textElement.textContent = currentPhrase.substring(0, this.currentCharIndex - 1);
                    this.currentCharIndex--;
                    setTimeout(() => this.type(), this.deletingSpeed);
                }, 30);
            } else {
                this.textElement.textContent = currentPhrase.substring(0, this.currentCharIndex - 1);
                this.currentCharIndex--;
                setTimeout(() => this.type(), this.deletingSpeed);
            }
        }
        else if (this.isDeleting && this.currentCharIndex === 0) {
            this.isDeleting = false;
            this.currentPhraseIndex++;
            setTimeout(() => this.type(), this.pauseAfterComplete);
        }
    }

    updateProgress() {
        const totalDuration = 7500;
        const interval = 50;
        const increment = (100 / totalDuration) * interval;
        
        const progressInterval = setInterval(() => {
            if (this.progress >= 100) {
                this.progress = 100;
                this.progressBar.style.width = '100%';
                this.percentage.textContent = '100%';
                clearInterval(progressInterval);
                this.isProgressComplete = true;
                this.checkCompletion();
                return;
            }
            
            this.progress += increment;
            
            if (this.progress > 100) {
                this.progress = 100;
            }
            
            this.progressBar.style.width = this.progress + '%';
            this.percentage.textContent = Math.floor(this.progress) + '%';
        }, interval);
    }

    checkCompletion() {
        if (this.isTypingComplete && this.isProgressComplete) {
            this.complete();
        }
    }

    complete() {
        setTimeout(() => {
            this.preloader.classList.add('fade-out');
            
            setTimeout(() => {
                this.preloader.style.display = 'none';
                this.content.classList.add('show');
            }, 800);
        }, 500);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const preloader = new TypewriterPreloader();
    preloader.init();
});

window.addEventListener('load', () => {
    console.log('Все ресурсы загружены');
});
