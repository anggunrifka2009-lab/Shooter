var scenePilihHero = new Phaser.Class({

    Extends: Phaser.Scene,

    initialize: function () {
        Phaser.Scene.call(this, {
            key: "scenePilihHero"
        });
    },

    init: function () {},

    preload: function () {

        this.load.setBaseURL('assets/');

        this.load.image("BGPilihPesawat", "images/BGPilihPesawat.png");

        this.load.image("ButtonNext", "images/ButtonNext.png");
        this.load.image("ButtonPrev", "images/ButtonPrev.png");
        this.load.image("ButtonPlay", "images/ButtonPlay.png");

        this.load.image("Pesawat1", "images/Pesawat1.png");
        this.load.image("Pesawat2", "images/Pesawat2.png");

        this.load.audio("snd_touchshooter", "audio/fx_touch.mp3");
    },

    create: function () {

        this.sound.stopAll();

        let background = this.add.image(
            game.canvas.width / 2,
            game.canvas.height / 2,
            "BGPilihPesawat"
        );

        background.setDepth(1);

        let txtJudul = this.add.text(
            game.canvas.width / 2,
            180,
            'PILIH PESAWAT',
            {
                fontFamily: 'Verdana, Arial',
                fontSize: '55px',
                color: '#ffff00',
                stroke: '#000000',
                strokeThickness: 6
            }
        );

        txtJudul.setOrigin(0.5);
        txtJudul.setDepth(2);

        this.listPesawat = [
            "Pesawat1",
            "Pesawat2"
        ];

        if (game.config.selectedHero === undefined) {
            game.config.selectedHero = 0;
        }

        this.heroPreview = this.add.image(
            game.canvas.width / 2,
            game.canvas.height / 2 - 30,
            this.listPesawat[game.config.selectedHero]
        );

        this.heroPreview.setDepth(2);
        this.heroPreview.setScale(0.5);

        let btnPrev = this.add.image(
            game.canvas.width / 2 - 220,
            game.canvas.height / 2 - 30,
            'ButtonPrev'
        );

        btnPrev.setDepth(3);
        btnPrev.setInteractive();

        let btnNext = this.add.image(
            game.canvas.width / 2 + 220,
            game.canvas.height / 2 - 30,
            'ButtonNext'
        );

        btnNext.setDepth(3);
        btnNext.setInteractive();

        let btnPlay = this.add.image(
            game.canvas.width / 2,
            game.canvas.height / 2 + 220,
            'ButtonPlay'
        );

        btnPlay.setDepth(3);
        btnPlay.setInteractive();

        btnNext.on('pointerdown', function () {

            try {
                this.sound.play('snd_touchshooter');
            } catch (e) {}

            game.config.selectedHero++;

            if (game.config.selectedHero >= this.listPesawat.length) {
                game.config.selectedHero = 0;
            }

            this.heroPreview.setTexture(
                this.listPesawat[game.config.selectedHero]
            );

        }, this);

        btnPrev.on('pointerdown', function () {

            try {
                this.sound.play('snd_touchshooter');
            } catch (e) {}

            game.config.selectedHero--;

            if (game.config.selectedHero < 0) {
                game.config.selectedHero = this.listPesawat.length - 1;
            }

            this.heroPreview.setTexture(
                this.listPesawat[game.config.selectedHero]
            );

        }, this);

        btnPlay.on('pointerdown', function () {

            this.sound.stopAll();

            try {
                this.sound.play('snd_touchshooter');
            } catch (e) {}

            this.scene.start("scenePlay");

        }, this);

        btnPlay.on('pointerover', function () {
            btnPlay.setScale(1.1);
        });

        btnPlay.on('pointerout', function () {
            btnPlay.setScale(1.0);
        });

    },

    update: function () {}

});