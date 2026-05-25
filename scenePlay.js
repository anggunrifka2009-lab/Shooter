var scenePlay = new Phaser.Class({
    Extends: Phaser.Scene,
    initialize: function () {
        Phaser.Scene.call(this, { key: "scenePlay" });
    },
    init: function () {},
    preload: function () {
        this.load.setBaseURL('assets/');
        this.load.image("BG1", "images/BG1.png");
        this.load.image("BG2", "images/BG2.png");
        this.load.image("BG3", "images/BG3.png");
        this.load.image("GroundTransisi", "images/Transisi.png");
        this.load.image("Pesawat1", "images/Pesawat1.png");
        this.load.image("Pesawat2", "images/Pesawat2.png");
        this.load.image("Peluru", "images/Peluru.png");
        this.load.image("EfekLedakan", "images/EfekLedakan.png");
        this.load.image("cloud", "images/cloud.png");
        this.load.image("Musuh1", "images/Musuh1.png");
        this.load.image("Musuh2", "images/Musuh2.png");
        this.load.image("Musuh3", "images/Musuh3.png");
        this.load.image("MusuhBos", "images/MusuhBos.png");
        
        // Load asset tombol audio tambahan
        this.load.image("ButtonMenu", "images/ButtonMenu.png");
        this.load.image("ButtonMusicOn", "images/ButtonMusicOn.png");
        this.load.image("ButtonMusicOff", "images/ButtonMusicOff.png");
        this.load.image("ButtonSoundOn", "images/ButtonSoundOn.png");
        this.load.image("ButtonSoundOff", "images/ButtonSoundOff.png");

        this.load.audio("snd_shoot", "audio/music_menu.mp3");
        this.load.audio("snd_explode", "audio/fx_explode.mp3");
        this.load.audio("snd_play", "audio/music_play.mp3");
    },
    create: function () {
        // Pastikan default state config audio global sudah ada
        if (game.config.musicOn === undefined) game.config.musicOn = true;
        if (game.config.soundOn === undefined) game.config.soundOn = true;

        // Putar musik latar jika setting global musicOn bernilai true
        try {
            this.soundPlayBack = this.sound.add('snd_play', { loop: true });
            if (game.config.musicOn && !this.sound.mute) {
                this.soundPlayBack.play();
            }
        } catch (e) {
            console.log("Gagal memutar musik latar: " + e.message);
        }

        this.lastBgIndex = Phaser.Math.Between(1, 3);
        this.bgBottomSize = { 'width': 768, 'height': 1664 };
        this.arrBgBottom = [];

        this.createBGBottom = function (xPos, yPos) {
            let bgBottom = this.add.image(xPos, yPos, "BG" + this.lastBgIndex);
            bgBottom.setData('kecepatan', 3);
            bgBottom.setDepth(1);
            bgBottom.flipX = Phaser.Math.Between(0, 1);
            this.arrBgBottom.push(bgBottom);

            let newBgIndex = Phaser.Math.Between(1, 3);
            if (newBgIndex != this.lastBgIndex) {
                let bgBottomAdditon = this.add.image(xPos, yPos - this.bgBottomSize.height / 2, "GroundTransisi");
                bgBottomAdditon.setData('kecepatan', 3);
                bgBottomAdditon.setData('tambahan', true);
                bgBottomAdditon.setDepth(2);
                bgBottomAdditon.flipX = Phaser.Math.Between(0, 1);
                this.arrBgBottom.push(bgBottomAdditon);
            }
            this.lastBgIndex = newBgIndex;
        };

        this.addBGBottom = function () {
            if (this.arrBgBottom.length > 0) {
                let lastBG = this.arrBgBottom[this.arrBgBottom.length - 1];
                if (lastBG.getData('tambahan')) {
                    lastBG = this.arrBgBottom[this.arrBgBottom.length - 2];
                }
                this.createBGBottom(game.canvas.width / 2, lastBG.y - this.bgBottomSize.height);
            } else {
                this.createBGBottom(game.canvas.width / 2, game.canvas.height - this.bgBottomSize.height / 2);
            }
        };

        this.addBGBottom();
        this.addBGBottom();
        this.addBGBottom();

        this.bgCloudSize = { 'width': 768, 'height': 1962 };
        this.arrBgTop = [];

        this.createBGTop = function (xPos, yPos) {
            var bgTop = this.add.image(xPos, yPos, 'cloud');
            bgTop.setData('kecepatan', 6);
            bgTop.setDepth(5);
            bgTop.flipX = Phaser.Math.Between(0, 1);
            bgTop.setAlpha(Phaser.Math.Between(4, 7) / 10);
            this.arrBgTop.push(bgTop);
        };

        this.addBGTop = function () {
            if (this.arrBgTop.length > 0) {
                let lastBG = this.arrBgTop[this.arrBgTop.length - 1];
                this.createBGTop(game.canvas.width / 2, lastBG.y - this.bgCloudSize.height * Phaser.Math.Between(1, 4));
            } else {
                this.createBGTop(game.canvas.width / 2, -this.bgCloudSize.height);
            }
        };

        this.addBGTop();

        this.scoreGlobal = 0;
        this.scoreLabel = this.add.text(X_POSITION.CENTER, Y_POSITION.TOP + 80, '0', {
            fontFamily: 'Verdana, Arial',
            fontSize: '70px',
            color: '#ffffff',
            stroke: '#5c5c5c',
            strokeThickness: 2
        });
        this.scoreLabel.setOrigin(0.5);
        this.scoreLabel.setDepth(100);

        // ================= INTEGRASI FITUR TOMBOL AUDIO MULTI-SCENE =================
        let btnMenu = this.add.image(60, 140, 'ButtonMenu'); // Diturunkan sedikit agar tidak menabrak batas atas
        btnMenu.setDepth(101);
        btnMenu.setInteractive();

        let containerSetting = this.add.container(0, 0).setDepth(102).setVisible(false);

        let btnMusic = this.add.image(160, 140, game.config.musicOn ? 'ButtonMusicOn' : 'ButtonMusicOff').setInteractive();
        let btnSound = this.add.image(260, 140, game.config.soundOn ? 'ButtonSoundOn' : 'ButtonSoundOff').setInteractive();
        
        containerSetting.add([btnMusic, btnSound]);

        btnMenu.on('pointerdown', function () {
            containerSetting.setVisible(!containerSetting.visible);
        }, this);

        btnMusic.on('pointerdown', function () {
            game.config.musicOn = !game.config.musicOn;
            if (game.config.musicOn) {
                btnMusic.setTexture('ButtonMusicOn');
                if (this.soundPlayBack && !this.soundPlayBack.isPlaying && !this.sound.mute) {
                    this.soundPlayBack.play();
                }
            } else {
                btnMusic.setTexture('ButtonMusicOff');
                if (this.soundPlayBack && this.soundPlayBack.isPlaying) {
                    this.soundPlayBack.stop();
                }
            }
        }, this);

        btnSound.on('pointerdown', function () {
            game.config.soundOn = !game.config.soundOn;
            if (game.config.soundOn) {
                btnSound.setTexture('ButtonSoundOn');
            } else {
                btnSound.setTexture('ButtonSoundOff');
            }
        }, this);
        // ============================================================================

        this.thisHeroShip = this.physics.add.image(X_POSITION.CENTER, Y_POSITION.BOTTOM - 200, 'Pesawat1');
        this.thisHeroShip.setDepth(4);
        this.thisHeroShip.setScale(0.35);

        this.cursorKeyListener = this.input.keyboard.createCursorKeys();
        this.spaceKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);

        this.input.on('pointermove', function(pointer, currentlyOver){
            console.log(pointer);
            console.log("pointer.x : " + pointer.x + " pointer.y : " + pointer.y);
        }, this);

        this.arrPeluruHero = [];
        this.timerTembakHero = 0;
        this.delayTembakHero = 15;

        this.createPeluruHero = function (xPos, yPos) {
            var peluru = this.physics.add.image(xPos, yPos, 'Peluru');
            peluru.setDepth(3);
            this.arrPeluruHero.push(peluru);
            
            // Cek kondisi sound effect soundOn global sebelum berbunyi
            if (game.config.soundOn && !this.sound.mute) {
                try {
                    this.sound.play('snd_shoot');
                } catch (e) {}
            }
        };

        this.arrMusuh = [];
        this.timerMusuh = 0;
        this.delayMusuh = 40;
        this.kecepatanMusuhGlobal = 4;

        this.createMusuh = function (xPos, yPos) {
            var indexMusuh = Phaser.Math.Between(1, 3);
            var musuh = this.physics.add.image(xPos, yPos, 'Musuh' + indexMusuh);
            musuh.setDepth(4);
            musuh.setScale(0.35);
            this.arrMusuh.push(musuh);
        };

        this.arrMusuhBos = [];
        this.createMusuhBos = function (xPos, yPos) {
            var musuhBos = this.physics.add.image(xPos, yPos, 'MusuhBos');
            musuhBos.setDepth(4);
            musuhBos.setScale(0.5);
            this.arrMusuhBos.push(musuhBos);
        };

        this.arrEfekLedakan = [];
        this.createEfekLedakan = function (xPos, yPos) {
            var ledakan = this.add.image(xPos, yPos, 'EfekLedakan');
            ledakan.setDepth(4);
            ledakan.setScale(0.1);
            ledakan.setData('timer', 0);
            this.arrEfekLedakan.push(ledakan);
            
            // Cek kondisi sound effect soundOn global sebelum berbunyi
            if (game.config.soundOn && !this.sound.mute) {
                try {
                    this.sound.play('snd_explode');
                } catch (e) {}
            }
        };

        this.physics.add.overlap(this.arrPeluruHero, this.arrMusuh, function (peluru, musuh) {
            for (let i = 0; i < this.arrPeluruHero.length; i++) {
                if (this.arrPeluruHero[i] == peluru) {
                    this.arrPeluruHero.splice(i, 1);
                    break;
                }
            }
            peluru.destroy();

            for (let i = 0; i < this.arrMusuh.length; i++) {
                if (this.arrMusuh[i] == musuh) {
                    this.arrMusuh.splice(i, 1);
                    break;
                }
            }
            this.createEfekLedakan(musuh.x, musuh.y);
            musuh.destroy();

            this.scoreGlobal += 10;
            this.scoreLabel.setText(this.scoreGlobal);

            if (this.scoreGlobal % 200 == 0) {
                this.createMusuhBos(X_POSITION.CENTER, -100);
            } else if (this.scoreGlobal % 100 == 0) {
                this.kecepatanMusuhGlobal += 1;
            }
        }, null, this);

        this.physics.add.overlap(this.arrPeluruHero, this.arrMusuhBos, function (peluru, musuhBos) {
            for (let i = 0; i < this.arrPeluruHero.length; i++) {
                if (this.arrPeluruHero[i] == peluru) {
                    this.arrPeluruHero.splice(i, 1);
                    break;
                }
            }
            peluru.destroy();

            for (let i = 0; i < this.arrMusuhBos.length; i++) {
                if (this.arrMusuhBos[i] == musuhBos) {
                    this.arrMusuhBos.splice(i, 1);
                    break;
                }
            }
            this.createEfekLedakan(musuhBos.x, musuhBos.y);
            musuhBos.destroy();

            this.scoreGlobal += 50;
            this.scoreLabel.setText(this.scoreGlobal);
        }, null, this);

        this.physics.add.overlap(this.thisHeroShip, this.arrMusuh, function (hero, musuh) {
            for (let i = 0; i < this.arrMusuh.length; i++) {
                if (this.arrMusuh[i] == musuh) {
                    this.arrMusuh.splice(i, 1);
                    break;
                }
            }
            this.createEfekLedakan(musuh.x, musuh.y);
            musuh.destroy();
            if (this.soundPlayBack) {
                this.soundPlayBack.stop();
            }
            this.scene.start("sceneGameOver");
        }, null, this);

        this.physics.add.overlap(this.thisHeroShip, this.arrMusuhBos, function (hero, musuhBos) {
            for (let i = 0; i < this.arrMusuhBos.length; i++) {
                if (this.arrMusuhBos[i] == musuhBos) {
                    this.arrMusuhBos.splice(i, 1);
                    break;
                }
            }
            this.createEfekLedakan(musuhBos.x, musuhBos.y);
            musuhBos.destroy();
            if (this.soundPlayBack) {
                this.soundPlayBack.stop();
            }
            this.scene.start("sceneGameOver");
        }, null, this);
    },
    update: function () {
        for (let i = 0; i < this.arrBgBottom.length; i++) {
            this.arrBgBottom[i].y += this.arrBgBottom[i].getData('kecepatan');
            if (this.arrBgBottom[i].y >= game.canvas.height + this.bgBottomSize.height / 2) {
                this.addBGBottom();
                this.arrBgBottom[i].destroy();
                this.arrBgBottom.splice(i, 1);
                break;
            }
        }

        for (let i = 0; i < this.arrBgTop.length; i++) {
            this.arrBgTop[i].y += this.arrBgTop[i].getData('kecepatan');
            if (this.arrBgTop[i].y >= game.canvas.height + this.bgCloudSize.height / 2) {
                this.arrBgTop[i].destroy();
                this.arrBgTop.splice(i, 1);
                this.addBGTop();
                break;
            }
        }

        if (this.cursorKeyListener && this.cursorKeyListener.left.isDown) {
            this.thisHeroShip.x -= 7;
        }
        if (this.cursorKeyListener && this.cursorKeyListener.right.isDown) {
            this.thisHeroShip.x += 7;
        }
        if (this.cursorKeyListener && this.cursorKeyListener.up.isDown) {
            this.thisHeroShip.y -= 7;
        }
        if (this.cursorKeyListener && this.cursorKeyListener.down.isDown) {
            this.thisHeroShip.y += 7;
        }

        if (this.thisHeroShip) {
            if (this.thisHeroShip.x < 70) {
                this.thisHeroShip.x = 70;
            }
            if (this.thisHeroShip.x > (X_POSITION.RIGHT - 70)) {
                this.thisHeroShip.x = X_POSITION.RIGHT - 70;
            }
            if (this.thisHeroShip.y < 70) {
                this.thisHeroShip.y = 70;
            }
            if (this.thisHeroShip.y > (Y_POSITION.BOTTOM - 70)) {
                this.thisHeroShip.y = Y_POSITION.BOTTOM - 70;
            }
        }

        if (this.spaceKey && this.spaceKey.isDown) {
            this.timerTembakHero++;
            if (this.timerTembakHero >= this.delayTembakHero) {
                this.createPeluruHero(this.thisHeroShip.x, this.thisHeroShip.y - 50);
                this.timerTembakHero = 0;
            }
        }

        for (let i = 0; i < this.arrPeluruHero.length; i++) {
            this.arrPeluruHero[i].y -= 12;
            if (this.arrPeluruHero[i].y < -50) {
                this.arrPeluruHero[i].destroy();
                this.arrPeluruHero.splice(i, 1);
                break;
            }
        }

        if (this.arrMusuhBos.length == 0) {
            this.timerMusuh++;
            if (this.timerMusuh >= this.delayMusuh) {
                var xAcak = Phaser.Math.Between(70, X_POSITION.RIGHT - 70);
                this.createMusuh(xAcak, -50);
                this.timerMusuh = 0;
            }
        }

        for (let i = 0; i < this.arrMusuh.length; i++) {
            this.arrMusuh[i].y += this.kecepatanMusuhGlobal;
            if (this.arrMusuh[i].y > game.canvas.height + 50) {
                this.arrMusuh[i].destroy();
                this.arrMusuh.splice(i, 1);
                break;
            }
        }

        for (let i = 0; i < this.arrMusuhBos.length; i++) {
            var bos = this.arrMusuhBos[i];
            if (bos.y < 150) {
                bos.y += 2;
            }
        }

        for (let i = 0; i < this.arrEfekLedakan.length; i++) {
            let ledakan = this.arrEfekLedakan[i];
            let timer = ledakan.getData('timer');
            timer++;
            ledakan.setData('timer', timer);

            if (timer < 10) {
                ledakan.setScale(ledakan.scaleX + 0.04);
            } else {
                ledakan.setAlpha(ledakan.alpha - 0.1);
            }

            if (ledakan.alpha <= 0) {
                ledakan.destroy();
                this.arrEfekLedakan.splice(i, 1);
                break;
            }
        }
    },
});