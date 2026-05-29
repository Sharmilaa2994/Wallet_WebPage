import paho.mqtt.client as mqtt
from blockchain import transfer

BROKER = "broker.hivemq.com"
TOPIC = "iot/reward"

def on_message(client, userdata, msg):
    address = msg.payload.decode()
    print("Rewarding:", address)

    tx = transfer(address, 10)
    print("TX:", tx)

client = mqtt.Client()
client.on_message = on_message

client.connect(BROKER, 1883, 60)
client.subscribe(TOPIC)

def start():
    client.loop_start()