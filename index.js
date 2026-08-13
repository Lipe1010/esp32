let web = null
let id = 'ESP32FMZ'

web = new Paho.MQTT.Client(
    'broker.hivemq.com',
    8884,
    id
)

web.connect ({
    useSSL: true,
    onSuccess: function() {
        alert('Conectadooo')
    },
    onFailure: function() {
        alert('Falha na conexão')
    }
})


// Função para o botão vermelho
function acaoVermelho() {
    const msg = new Paho.MQTT.Message('')
    msg.destinationName = 'senai510/fmz/ligar/vermelho'
    web.send(msg)
}

// Função para o botão verde
function acaoVerde() {
    const msg = new Paho.MQTT.Message('')
    msg.destinationName = 'senai510/fmz/ligar/verde'
    web.send(msg)
}