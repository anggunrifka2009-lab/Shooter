var sceneGameOver = new Phaser.Class({

    Extends: Phaser.Scene,

    initialize: function () {
        Phaser.Scene.call(this, {
            key: "sceneGameOver"
        });
    },

    init: function () {},

    preload: function () {

        this.load.setBaseURL('assets/');

        this.load.image("BGPlay", "images/BGPlay.png");
        this.load.image("ButtonPlay", "images/ButtonPlay.png");

        this.load.audio("snd_gameover", "audio/music_gameover.mp3");
        this.load.audio("snd_touchshooter", "audio/fx_touch.mp3");
    },

    create: function () {

        this.sound.stopAll();

        let background = this.add.image(
            game.canvas.width / 2,
            game.canvas.height / 2,
            "BGPlay"
        );

        background.setDepth(1);

        try {
            this.sound.play('snd_gameover', {
                loop: true
            });
        } catch (e) {}

        let txtGameOver = this.add.text(
            game.canvas.width / 2,
            game.canvas.height / 2 - 250,
            'GAME OVER',
            {
                fontFamily: 'Verdana, Arial',
                fontSize: '80px',
                color: '#ff0000',
                stroke: '#000000',
                strokeThickness: 6
            }
        );

        txtGameOver.setOrigin(0.5);
        txtGameOver.setDepth(2);

        let currentScore = this.scene.get('scenePlay').scoreGlobal || 0;

        let highScore = localStorage.getItem('highScore') || 0;

        if (currentScore > highScore) {
            highScore = currentScore;
            localStorage.setItem('highScore', highScore);
        }

        let txtScore = this.add.text(
            game.canvas.width / 2,
            game.canvas.height / 2 - 120,
            'SCORE: ' + currentScore,
            {
                fontFamily: 'Verdana, Arial',
                fontSize: '40px',
                color: '#ffffff',
                stroke: '#000000',
                strokeThickness: 4
            }
        );

        txtScore.setOrigin(0.5);
        txtScore.setDepth(2);

        let txtHighScore = this.add.text(
            game.canvas.width / 2,
            game.canvas.height / 2 - 50,
            'HIGH SCORE: ' + highScore,
            {
                fontFamily: 'Verdana, Arial',
                fontSize: '40px',
                color: '#ffff00',
                stroke: '#000000',
                strokeThickness: 4
            }
        );

        txtHighScore.setOrigin(0.5);
        txtHighScore.setDepth(2);

        let btnRestart = this.add.image(
            game.canvas.width / 2,
            game.canvas.height / 2 + 100,
            'ButtonPlay'
        );

        btnRestart.setDepth(2);
        btnRestart.setInteractive();

        btnRestart.on('pointerover', function () {
            btnRestart.setScale(1.1);
        });

        btnRestart.on('pointerout', function () {
            btnRestart.setScale(1.0);
        });

        btnRestart.on('pointerdown', function () {

            this.sound.stopAll();

            try {
                this.sound.play('snd_touchshooter');
            } catch (e) {}

            this.scene.start("scenePlay");

        }, this);
    },

    update: function () {}

});