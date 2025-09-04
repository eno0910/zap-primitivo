enum RadioMessage {
    message1 = 49434,
    SIM = 1008,
    SIM2 = 12366,
    NAO = 38124,
    NAO2 = 47292
}
input.onButtonPressed(Button.A, function () {
    basic.showString("SIM")
    radio.sendMessage(RadioMessage.SIM)
})
radio.onReceivedMessage(RadioMessage.SIM2, function () {
    basic.showString("SIM")
})
input.onButtonPressed(Button.B, function () {
    basic.showString("NAO")
    radio.sendMessage(RadioMessage.NAO)
})
radio.onReceivedMessage(RadioMessage.NAO2, function () {
    basic.showString("NAO")
})
basic.forever(function () {
    radio.setGroup(17)
    basic.showIcon(IconNames.Happy)
})
