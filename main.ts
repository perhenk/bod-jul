input.onButtonPressed(Button.A, function () {
    basic.showString("God juil PH! <3")
})
input.onButtonPressed(Button.B, function () {
    music.play(music.stringPlayable("E - E - E E E - ", 140), music.PlaybackMode.UntilDone)
    music.play(music.stringPlayable("E - E - E E E - ", 140), music.PlaybackMode.UntilDone)
    music.play(music.stringPlayable("E - G G C C C D ", 140), music.PlaybackMode.UntilDone)
    music.play(music.stringPlayable("E E E E - - - - ", 140), music.PlaybackMode.UntilDone)
})
basic.forever(function () {
	
})
