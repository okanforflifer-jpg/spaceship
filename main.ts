input.onLogoEvent(TouchButtonEvent.LongPressed, function () {
    game.gameOver()
})
input.onButtonPressed(Button.A, function () {
    Ship.move(-1)
})
input.onGesture(Gesture.FreeFall, function () {
    game.pause()
})
input.onButtonPressed(Button.AB, function () {
    Shot = game.createSprite(Ship.get(LedSpriteProperty.X), Ship.get(LedSpriteProperty.Y))
    for (let index = 0; index < 5; index++) {
        Shot.change(LedSpriteProperty.Y, -1)
        basic.pause(100)
    }
})
input.onButtonPressed(Button.B, function () {
    Ship.move(1)
})
input.onGesture(Gesture.Shake, function () {
    game.pause()
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
	
})
let Shot: game.LedSprite = null
let Ship: game.LedSprite = null
Ship = game.createSprite(2, 4)
let Enemy01 = game.createSprite(2, 0)
Shot = game.createSprite(2, 0)
Enemy01.delete()
Shot.delete()
game.setScore(0)
Enemy01.delete()
basic.forever(function () {
    if (Shot.isTouching(Enemy01)) {
        Enemy01.delete()
        Shot.delete()
        game.addScore(1)
    } else if (Enemy01.isTouching(Ship)) {
        game.gameOver()
    } else if (Enemy01.get(LedSpriteProperty.Y) == 4) {
        game.gameOver()
    }
})
basic.forever(function () {
    if (!(Enemy01.isDeleted())) {
        Enemy01.change(LedSpriteProperty.Y, 1)
    }
})
basic.forever(function () {
    basic.pause(1000)
    if (Shot.get(LedSpriteProperty.Y) == 0) {
        Shot.delete()
    }
})
basic.forever(function () {
    basic.pause(randint(1000, 3000))
    if (Enemy01.isDeleted()) {
        Enemy01 = game.createSprite(randint(0, 4), 0)
    }
})
