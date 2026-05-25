var sceneMenu = new Phaser.Class({

    Extends: Phaser.Scene,

    initialize: function () {
        Phaser.Scene.call(this, {
            key: "sceneMenu"
        });
    },

    init: function () {},

    preload: function () {

        this.load.setBaseURL('assets/');

        this.load.image("BGPlay", "images/BGPlay.png");
        this.load.image("Title", "images/Title.png");
        this.load.image("ButtonPlay", "images/ButtonPlay.png");

        this.load.audio("snd_menu", "audio/music_menu.mp3");
        this.load.audio("snd_touchshooter", "audio/fx_touch.mp3");
    },

    create: function () {

        X_POSITION = {
            "LEFT": 0,
            "CENTER": game.canvas.width / 2,
            "RIGHT": game.canvas.width,
        };

        Y_POSITION = {
            "TOP": 0,
            "CENTER": game.canvas.height / 2,
            "BOTTOM": game.canvas.height,
        };

        this.sound.stopAll();

        this.musicMenu = this.sound.add('snd_menu', {
            loop: true
        });

        this.musicMenu.play();

        this.add.image(
            X_POSITION.CENTER,
            Y_POSITION.CENTER,
            'BGPlay'
        );

        var titleGame = this.add.image(
            X_POSITION.CENTER,
            Y_POSITION.CENTER - 150,
            'Title'
        );

        var buttonPlay = this.add.image(
            X_POSITION.CENTER,
            Y_POSITION.CENTER + 150,
            'ButtonPlay'
        );

        buttonPlay.setInteractive();

        this.input.on('gameobjectover', function(pointer, gameObject){

            if(gameObject == buttonPlay){
                buttonPlay.setTint(0x999999);
            }

        }, this);

        this.input.on('gameobjectout', function(pointer, gameObject){

            if(gameObject == buttonPlay){
                buttonPlay.setTint(0xffffff);
            }

        }, this);

        this.input.on('gameobjectup', function(pointer, gameObject){

            if(gameObject == buttonPlay){

                buttonPlay.setTint(0xffffff);

                this.sound.play('snd_touchshooter');

                this.musicMenu.stop();

                this.scene.start("scenePilihHero");
            }

        }, this);
    },

    update: function () {}

});