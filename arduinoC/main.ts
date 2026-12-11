declare const Generator: any;

enum DigitalPin {
    //% block="D0 (IO44)"
    IO44 = 44,
    //% block="D1 (IO43)"
    IO43 = 43,
    //% block="D2 (IO7)"
    IO7 = 7,
    //% block="D3 (IO14)"
    IO14 = 14,
    //% block="D4 (IO15)"
    IO15 = 15,
    //% block="D5 (IO16)"
    IO16 = 16,
    //% block="D6 (IO17)"
    IO17 = 17,
    //% block="D7 (IO18)"
    IO18 = 18,
    //% block="D8 (IO21)"
    IO21 = 21,
    //% block="D9 (IO38)"
    IO38 = 38,
    //% block="D10 (IO10)"
    IO10 = 10,
    //% block="D11 (IO11)"
    IO11 = 11,
    //% block="D12 (IO13)"
    IO13 = 13,
    //% block="D13 (IO12)"
    IO12 = 12,
    //% block="A0 (IO1)"
    IO1 = 1,
    //% block="A1 (IO2)"
    IO2 = 2,
    //% block="A2 (IO3)"
    IO3 = 3,
    //% block="A3 (IO4)"
    IO4 = 4,
    //% block="A4 (IO5)"
    IO5 = 5,
    //% block="A5 (IO6)"
    IO6 = 6,
    //% block="SDA (IO8)"
    IO8 = 8,
    //% block="SCL (IO9)"
    IO9 = 9,
    //% block="BOOT (IO0)"
    IO0 = 0,
    //% block="IO39"
    IO39 = 39,
    //% block="IO40"
    IO40 = 40,
    //% block="IO41"
    IO41 = 41,
    //% block="IO42"
    IO42 = 42,
    //% block="IO47"
    IO47 = 47,
    //% block="RGB48 (IO48)"
    IO48 = 48
}

enum AnalogPin {
    //% block="A0 (IO1)"
    IO1 = 1,
    //% block="A1 (IO2)"
    IO2 = 2,
    //% block="A2 (IO3)"
    IO3 = 3,
    //% block="A3 (IO4)"
    IO4 = 4,
    //% block="A4 (IO5)"
    IO5 = 5,
    //% block="A5 (IO6)"
    IO6 = 6,
    //% block="D2 (IO7)"
    IO7 = 7,
    //% block="SDA (IO8)"
    IO8 = 8,
    //% block="SCL (IO9)"
    IO9 = 9,
    //% block="D10 (IO10)"
    IO10 = 10
}

enum PinLevel {
    //% block="HIGH"
    HIGH,
    //% block="LOW"
    LOW
}

function resolveGpioPin(rawPin: any): string {
    const pinStr = String(rawPin).trim();
    if (/^IO\d+$/.test(pinStr)) {
        return pinStr.slice(2);
    }
    return pinStr;
}

//% color="#00897B" iconWidth=50 iconHeight=40
namespace makereduS3Plus {

    //% block="set digital pin [PIN] output [LEVEL]" blockType="command"
    //% PIN.shadow="dropdown" PIN.options="DigitalPin" PIN.defl="IO12"
    //% LEVEL.shadow="dropdown" LEVEL.options="PinLevel" LEVEL.defl="HIGH"
    export function setDigitalPin(parameter: any, block: any) {
        const pin = resolveGpioPin(parameter.PIN.code);
        const level = parameter.LEVEL.code;
        Generator.addSetup(`pinMode_${pin}`, `pinMode(${pin}, OUTPUT);`);
        Generator.addCode(`digitalWrite(${pin}, ${level});`);
    }

    //% block="read digital pin [PIN]" blockType="boolean"
    //% PIN.shadow="dropdown" PIN.options="DigitalPin" PIN.defl="IO0"
    export function readDigitalPin(parameter: any, block: any) {
        const pin = resolveGpioPin(parameter.PIN.code);
        Generator.addSetup(`pinMode_${pin}`, `pinMode(${pin}, INPUT);`);
        Generator.addCode([`digitalRead(${pin})`, Generator.ORDER_UNARY_POSTFIX]);
    }

    //% block="read analog pin [PIN]" blockType="reporter"
    //% PIN.shadow="dropdown" PIN.options="AnalogPin" PIN.defl="IO1"
    export function readAnalogPin(parameter: any, block: any) {
        const pin = resolveGpioPin(parameter.PIN.code);
        Generator.addCode([`analogRead(${pin})`, Generator.ORDER_UNARY_POSTFIX]);
    }

    //% block="set PWM pin [PIN] value [VALUE]" blockType="command"
    //% PIN.shadow="dropdown" PIN.options="DigitalPin" PIN.defl="IO14"
    //% VALUE.shadow="range" VALUE.params.min=0 VALUE.params.max=255 VALUE.defl=128
    export function setPwmPin(parameter: any, block: any) {
        const pin = resolveGpioPin(parameter.PIN.code);
        const value = parameter.VALUE.code;
        Generator.addCode(`analogWrite(${pin}, ${value});`);
    }

    //% block="set onboard RGB48 color R:[R] G:[G] B:[B]" blockType="command"
    //% R.shadow="range" R.params.min=0 R.params.max=255 R.defl=255
    //% G.shadow="range" G.params.min=0 G.params.max=255 G.defl=0
    //% B.shadow="range" B.params.min=0 B.params.max=255 B.defl=0
    export function setOnboardRgb(parameter: any, block: any) {
        const r = parameter.R.code;
        const g = parameter.G.code;
        const b = parameter.B.code;
        Generator.addCode(`neopixelWrite(48, ${r}, ${g}, ${b});`);
    }

    //% block="turn off onboard RGB48" blockType="command"
    export function turnOffOnboardRgb(parameter: any, block: any) {
        Generator.addCode("neopixelWrite(48, 0, 0, 0);");
    }

    //% block="init default I2C (SDA=IO8, SCL=IO9)" blockType="command"
    export function initDefaultI2c(parameter: any, block: any) {
        Generator.addInclude("Wire", "#include <Wire.h>");
        Generator.addCode("Wire.begin(8, 9);");
    }
}
