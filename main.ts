namespace SpriteKind {
    export const GameBoard = SpriteKind.create()
}
function scorecard () {
    printString(3, 3, 2, "SCORECARD", false)
    printString(3, 4, 2, "SCORE " + info.score(), false)
    printString(3, 5, 2, "HIGH " + HS, false)
    printString(3, 6, 2, "SHOTS " + KP, false)
    printString(3, 7, 2, "HITS " + KC, false)
    A = 0
    if (KP > 0) {
        A = Math.trunc(KC / KP * 100)
    }
    printString(3, 8, 2, "ACCURACY " + A, false)
}
// PRINT CHR$(147)
function clearScreen () {
    sprites.destroyAllSpritesOfKind(SpriteKind.Text)
    sprites.destroyAllSpritesOfKind(SpriteKind.GameBoard)
    gameboardSprites = []
}
function clearHitChar () {
    index = 9 - Math.idiv(KN - 1, 8)
    charIndex = (KN - 1) % 8
    if (charIndex == 0) {
        newString = " " + substrings[index].substr(1, substrings[index].length - 1)
    } else {
        newString = "" + substrings[index].substr(0, charIndex) + " " + substrings[index].substr(charIndex + 1, substrings[index].length - (charIndex + 1))
    }
    textSprite = gameboardSprites[index]
    textSprite.setText(newString)
    substrings[index] = newString
    x = textSprite.left + (3 + 6 * charIndex)
    y = textSprite.y
    hitCharSprite = sprites.create(assets.image`destroyedChar`, SpriteKind.Projectile)
    hitCharSprite.setPosition(x, y)
    sprites.destroy(hitCharSprite, effects.spray, 500)
}
function moveGameBoard (deltaX: number, deltaY: number) {
    for (let value of sprites.allOfKind(SpriteKind.GameBoard)) {
        value.x += deltaX
        value.y += deltaY
    }
}
KeyboardInput.onCharTyped(function (chars) {
    keys = "" + keys + chars
})
function newRound () {
    if (KR == KY$.length) {
        A = NY + 1
        if (A < 13) {
            NY = A
        }
    }
    LY = NY
    LX = 12
    LA = 1
    KN = 1
    MC = GS * 1
    KeyboardInput.enableKeyboard()
    drawScreen()
}
function newGame () {
    KeyboardInput.disableKeyboard()
    getLevel()
    KR = 1
    NY = 2
    KP = 0
    KC = 0
    newRound()
}
function printString (cx: number, cy: number, cc: number, text: string, isGameboard: boolean) {
    textSprite = textsprite.create(text, 0, cc)
    textSprite.setMaxFontHeight(8)
    textSprite.left = cx * 8
    textSprite.top = cy * 8
    if (isGameboard) {
        textSprite.setKind(SpriteKind.GameBoard)
        substrings.push(text)
        gameboardSprites.push(textSprite)
    }
}
function updateDebugSprite () {
    debugSprite.setText(KeyboardInput.getLastCharacter())
    debugSprite.left = 0
    debugSprite.bottom = scene.screenHeight()
}
function endRound () {
    KeyboardInput.disableKeyboard()
    scorecard()
    timer.after(5000, function () {
        newRound()
    })
}
function drawScreen () {
    clearScreen()
    debugSprite = textsprite.create("", 0, 1)
    debugSprite.left = 0
    debugSprite.bottom = scene.screenHeight()
    printString(0, 0, 14, TT$, false)
    printString(11, 0, 8, "Level " + GS, false)
    keys = ""
    KB$ = ""
    for (let index = 0; index <= 9; index++) {
        A = index + 1
        if (KR < KY$.length) {
            KR += 1
        }
        for (let index2 = 0; index2 <= 7; index2++) {
            Z = index2 + 1
            AA = randint(0, KR - 1)
            KB$ = "" + KB$ + KY$.charAt(AA)
        }
    }
    substrings = []
    gameboardSprites = []
    for (let index3 = 0; index3 <= 9; index3++) {
        printString(8 / moveFactor + 1, LY + index3, randint(2, 8), KB$.substr((9 - index3) * 8, 8), true)
    }
}
function getLevel () {
    GS = 0
    while (GS < 1 || GS > 9) {
        GS = game.askForNumber("Select level (1-9)", 1)
    }
}
let nextUpdate = 0
let AA = 0
let Z = 0
let KB$ = ""
let debugSprite: TextSprite = null
let GS = 0
let MC = 0
let LA = 0
let LX = 0
let LY = 0
let NY = 0
let KR = 0
let keys = ""
let hitCharSprite: Sprite = null
let y = 0
let x = 0
let textSprite: TextSprite = null
let newString = ""
let charIndex = 0
let KN = 0
let index = 0
let A = 0
let KC = 0
let KP = 0
let HS = 0
let gameboardSprites: TextSprite[] = []
let substrings: string[] = []
let moveFactor = 0
let KY$ = ""
let TT$ = ""
namespace userconfig {
    export const ARCADE_SCREEN_WIDTH = 160
    export const ARCADE_SCREEN_HEIGHT = 160
}
TT$ = "TYPE-N-FIRE"
KY$ = "asdfjkl'heitc.ornzuwb,yxvpqmg?/4738295610$&:@*!(-<[>=#%:^\"]`\\"
moveFactor = 4
let gameOver = false
substrings = ["a", "b", "c"]
substrings = []
gameboardSprites = [textsprite.create("")]
for (let value of gameboardSprites) {
    sprites.destroy(value)
}
gameboardSprites = []
newGame()
game.onUpdate(function () {
    if (gameOver) {
        return
    }
    if (game.runtime() >= nextUpdate) {
        MC = GS * 1
        nextUpdate = game.runtime() + (10 - MC) * (50 / moveFactor)
        A = LX + LA
        if (A > 3 && A < 21 * moveFactor) {
            LX = A
            if (LA < 0) {
                moveGameBoard(-4 / moveFactor, 0)
            } else {
                moveGameBoard(4 / moveFactor, 0)
            }
        } else {
            LY += 1
            LA = 0 - LA
            moveGameBoard(0, 4)
            if (LY + Math.trunc((80 - KN) / 8) == 23) {
                gameOver = true
                music.play(music.melodyPlayable(music.powerDown), music.PlaybackMode.UntilDone)
                scorecard()
                timer.after(5000, function () {
                    game.gameOver(info.score() > info.highScore())
                })
            }
        }
    }
    if (keys.length > 0) {
        KP += 1
        if (keys.charAt(0) == KB$.charAt(KN - 1)) {
            music.play(music.melodyPlayable(music.pewPew), music.PlaybackMode.InBackground)
            clearHitChar()
            KC += 1
            KN += 1
        } else {
            music.play(music.melodyPlayable(music.knock), music.PlaybackMode.InBackground)
        }
        if (keys.length == 1) {
            keys = ""
        } else {
            keys = keys.substr(1, keys.length - 1)
        }
        A = KC * 2 - (KP - KC)
        if (A < 0) {
            A = 0
        }
        info.setScore(A)
        if (A > info.highScore()) {
            HS = A
        }
        if (KN >= 81) {
            endRound()
        }
        updateDebugSprite()
    }
})
