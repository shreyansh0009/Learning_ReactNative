import React from 'react'
// import { NewAppScreen } from '@react-native/new-app-screen';
import {
  Text,
  Alert,
  TouchableOpacity,
  View,
} from 'react-native';

function Activity() {
  return (
    <>
     <View style={{ flex: 1 }}>
        <View
          style={{
            marginLeft:50,
            marginTop:20,
            backgroundColor: 'green',
            padding: 2,
            width: 100,
            height: 55,
            borderRadius: 10,
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <TouchableOpacity
            onPress={() => {
              Alert.alert('button one pressed!');
            }}
          >
            <Text style={{ color: '#000' }}>Button One</Text>
          </TouchableOpacity>
        </View>

        <View
          style={{
            marginTop:20,
            marginLeft:50,
            backgroundColor: 'red',
            padding: 2,
            width: 100,
            height: 55,
            borderRadius: 10,
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <TouchableOpacity
            onPress={() => {
              Alert.alert('Button Two pressed!');
            }}
          >
            <Text style={{ color: '#000' }}>Button Two</Text>
          </TouchableOpacity>
        </View>

        <View
          style={{
            marginTop:20,
            marginLeft:50,
            backgroundColor: 'yellow',
            padding: 2,
            width: 100,
            height: 55,
            borderRadius: 10,
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <TouchableOpacity
            onPress={() => {
              Alert.alert('Button Three Pressed!');
            }}
          >
            <Text style={{ color: '#000' }}>Button Three</Text>
          </TouchableOpacity>
        </View>

        <View
          style={{
            marginTop:20,
            marginLeft:50,
            backgroundColor: 'orange',
            padding: 2,
            width: 100,
            height: 55,
            borderRadius: 10,
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <TouchableOpacity
            onPress={() => {
              Alert.alert('Button four pressed!');
            }}
          >
            <Text style={{ color: '#000' }}>Button four</Text>
          </TouchableOpacity>
        </View>

        <View
          style={{
            marginTop:20,
            marginLeft:50,
            backgroundColor: 'violet',
            padding: 2,
            width: 100,
            height: 55,
            borderRadius: 10,
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <TouchableOpacity
            onPress={() => {
              Alert.alert('Button five pressed!');
            }}
          >
            <Text style={{ color: '#000' }}>Button five</Text>
          </TouchableOpacity>
        </View>
      </View>
    </>
  )
}

export default Activity