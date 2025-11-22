class TypewriterPreloader {
    constructor() {
        this.phrases = [
            'Сбор вдохновения…',
            'Завершающие штрихи…'
        ];
        this.currentPhraseIndex = 0;
        this.currentCharIndex = 0;
        this.isDeleting = false;
        this.typingSpeed = 80;
        this.deletingSpeed = 30;
        this.pauseBetweenPhrases = 1000;
        this.pauseAfterComplete = 400;
        this.pauseBeforeComplete = 1500;
        
        this.textElement = document.getElementById('typedText');
        this.progressBar = document.getElementById('progressBar');
        this.percentage = document.getElementById('percentage');
        this.preloader = document.getElementById('preloader');
        this.content = document.getElementById('content');
        this.spinner = document.querySelector('.spinner-circle');
        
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
            this.textElement.style.opacity = '0.8';
            this.textElement.textContent = currentPhrase.substring(0, this.currentCharIndex + 1);
            
            setTimeout(() => {
                this.textElement.style.opacity = '1';
            }, 20);
            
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
            this.textElement.textContent = currentPhrase.substring(0, this.currentCharIndex - 1);
            this.currentCharIndex--;
            setTimeout(() => this.type(), this.deletingSpeed);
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
            
            if (this.spinner) {
                const hue = 189;
                const saturation = Math.floor(this.progress);
                const lightness = Math.min(50 + (this.progress / 2), 85);
                
                const color = `hsl(${hue}, ${saturation}%, ${lightness}%)`;
                
                this.spinner.style.borderTopColor = color;
            }
        }, interval);
    }

    checkCompletion() {
        if (this.isTypingComplete && this.isProgressComplete) {
            this.complete();
        }
    }

    complete() {
        setTimeout(() => {
            this.preloader.classList.add('evaporate');
            
            setTimeout(() => {
                this.preloader.style.display = 'none';
                this.content.classList.add('show');
            }, 1500);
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
