// import React from 'react';
// import { SafeAreaView, StyleSheet } from 'react-native';
// import SpeechToText from './src/speechText';


// const App = () => {

//   return (
//     <SafeAreaView style={styles.container}>
//       <SpeechToText  /> 
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
// });

// export default App;

import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  PermissionsAndroid,
  Alert,
} from 'react-native';
import Voice from '@react-native-voice/voice';

const App = () => {
  const [result, setResult] = useState('');
  const [isLoading, setLoading] = useState(false);

  const speechStartHandler = e => {
    console.log('Speech started:', e);
  };

  const speechEndHandler = e => {
    console.log('Speech ended:', e);
    setLoading(false);
  };

  const speechResultsHandler = e => {
    console.log("Speech results received:", e);
    if (e.value && e.value.length > 0) {
      const text = e.value[0];
      setResult(text);
    } else {
      console.log("No speech results returned:", e);
    }
  };
  const requestMicrophonePermission = async () => {
    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
      {
        title: 'Microphone Permission',
        message: 'We need access to your microphone for voice recognition',
        buttonPositive: ''
      }
    );
    if (granted === PermissionsAndroid.RESULTS.GRANTED) {
      console.log('Microphone permission granted');
    } else {
      console.log('Microphone permission denied');
    }
  };
  
  useEffect(() => {
    requestMicrophonePermission();
  }, []);

  const speechErrorHandler = (e) => {
    console.log("Speech recognition error:", e);
    if (e.error?.code === '7') {
     Alert.alert("No match found. Please try speaking more clearly.");
    }
  };

  const startRecording = async () => {
    console.log("Start recording...");
    setLoading(true);
    try {
      await Voice.start('en-US');
      console.log("Voice recognition started...");
    } catch (error) {
      console.log('Error starting voice recognition:', error);
    }
  };

  const stopRecording = async () => {
    try {
      await Voice.stop();
      console.log("stoped onclick on stop buton")
      setLoading(false);
    } catch (error) {
      console.log('Error stopping voice recognition:', error);
    }
  };

  const clear = () => {
    setResult('');
  };
  const speechPartialResultsHandler = (e) => {
    console.log("Partial speech results:", e);
    if (e.value && e.value.length > 0) {
      setResult(e.value[0]); // Show the most recent partial result
    }
  };
  

  useEffect(() => {
    Voice.onSpeechStart = speechStartHandler;
    Voice.onSpeechEnd = speechEndHandler;
    Voice.onSpeechResults = speechResultsHandler;
    Voice.onSpeechError = speechErrorHandler;
    Voice.onSpeechPartialResults = speechPartialResultsHandler;
    return () => {
      Voice.destroy().then(Voice.removeAllListeners);
      console.log("destroy..........")
    };
  }, []);

  return (
    <View style={styles.container}>
      <SafeAreaView>
        <Text style={styles.headingText}>Voice to Text Recognition</Text>
        <View style={styles.textInputStyle}>
          <TextInput
            value={result}
            multiline={true}
            placeholder="Say something!"
            style={{
              flex: 1,
              height: '100%',
            color:'black'
            }}
            placeholderTextColor={'grey'}
            onChangeText={text => setResult(text)}
          />
        </View>
        <View style={styles.btnContainer}>
          {isLoading ? (
            <ActivityIndicator size="large" color="black" />
          ) : (
            <TouchableOpacity onPress={startRecording} style={styles.speak}>
              <Text style={{color: 'white', fontWeight: 'bold'}}>Speak</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity style={styles.stop} onPress={stopRecording}>
            <Text style={{color: 'white', fontWeight: 'bold'}}>Stop</Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity style={styles.clear} onPress={clear}>
          <Text style={{color: 'white', fontWeight: 'bold'}}>Clear</Text>
        </TouchableOpacity>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 24,
  },
  headingText: {
    alignSelf: 'center',
    marginVertical: 26,
    fontWeight: 'bold',
    fontSize: 26,
  },
  textInputStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
    height: 300,
    borderRadius: 20,
    paddingVertical: 16,
    paddingHorizontal: 16,
    shadowOffset: {width: 0, height: 1},
    shadowRadius: 2,
    elevation: 2,
    shadowOpacity: 0.4,
    color: 'black',
  },
  speak: {
    backgroundColor: 'black',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 8,
    borderRadius: 8,
  },
  stop: {
    backgroundColor: 'red',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 8,
    borderRadius: 8,
  },
  clear: {
    backgroundColor: 'black',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
    borderRadius: 8,
    marginTop: 15,
  },
  btnContainer: {
    display: 'flex',
    flexDirection: 'row',
    width: '50%',
    justifyContent: 'space-evenly',
    marginTop: 24,
  },
});

export default App;

// import axios from 'axios';
// import React, { useState } from 'react';
// import { View, TextInput, Button, Text, StyleSheet } from 'react-native';

// const App = () => {
//   const [userMessage, setUserMessage] = useState('');
//   const [chatGptResponse, setChatGptResponse] = useState('');
//   const API_KEY = 'const API_KEY = "YOUR_API_KEY"'; // Replace with your actual API key

//   // Function to send the message to ChatGPT
//   const sendMessage = async (message) => {
//     try {
//       const response = await axios.post(
//         'https://api.openai.com/v1/chat/completions',
//         {
//           model: 'gpt-3.5-turbo', // Ensure to use the correct model version
//           messages: [
//             { role: 'system', content: 'You are a helpful assistant.' },
//             { role: 'user', content: message },
//           ],
//         },
//         {
//           headers: {
//             Authorization: `Bearer ${API_KEY}`,
//             'Content-Type': 'application/json',
//           },
//         }
//       );
//       // Return the response from ChatGPT
//       return response.data.choices[0].message.content;
//     } catch (error) {
//       if (error.response) {
//         console.error('Error response from OpenAI:', error.response.data);
//       } else {
//         console.error('Error sending message to ChatGPT:', error.message);
//       }
//       throw error; // Rethrow to allow further handling in the caller function
//     }
//   };

//   // Handle the send button click
//   const handleSendMessage = async () => {
//     try {
//       const response = await sendMessage(userMessage);
//       setChatGptResponse(response); // Set the response to state
//     } catch (error) {
//       console.error('Error:', error);
//       setChatGptResponse('Sorry, something went wrong!');
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <TextInput
//         style={styles.input}
//         placeholder="Type a message"
//         value={userMessage}
//         onChangeText={setUserMessage} // Simplified onChangeText handler
//       />
//       <Button title="Send" onPress={handleSendMessage} />
//       {chatGptResponse ? (
//         <Text style={styles.response}>{chatGptResponse}</Text>
//       ) : null}
//     </View>
//   );
// };

// // Styles for the app components
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     padding: 20,
//   },
//   input: {
//     width: '100%',
//     height: 40,
//     borderColor: '#ccc',
//     borderWidth: 1,
//     paddingLeft: 10,
//     marginBottom: 20,
//   },
//   response: {
//     marginTop: 20,
//     fontSize: 16,
//     color: '#333',
//     textAlign: 'center',
//   },
// });

// export default App;
// import React from 'react';
// import { View, Button, Alert, StyleSheet } from 'react-native';
// import ReactNativeBiometrics from 'react-native-biometrics';
// import axios from 'axios';

// const BiometricLogin = () => {
//   const handleBiometricLogin = () => {
//     const rnBiometrics = new ReactNativeBiometrics();

//     // Check if the device supports biometrics
//     rnBiometrics.isSensorAvailable().then(({ available, biometryType }) => {
//       if (available) {
//         // Prompt the user for biometric authentication
//         rnBiometrics
//           .simplePrompt({ promptMessage: 'Authenticate to log in' })
//           .then((resultObject) => {
//             const { success } = resultObject;

//             if (success) {
//               // On successful biometric authentication, send the biometric data to the backend
//               sendBiometricData();
//             } else {
//               Alert.alert('Authentication Failed', 'Please try again.');
//             }
//           })
//           .catch(() => {
//             Alert.alert('Authentication Cancelled', 'Biometric authentication was cancelled.');
//           });
//       } else {
//         Alert.alert(
//           'Biometrics Not Supported',
//           'Your device does not support biometric authentication.'
//         );
//       }
//     });
//   };

//   // Function to send biometric data to the backend for verification
//   const sendBiometricData = async () => {
//     try {
//       // You will send a biometric token or a unique identifier based on the biometric scan
//       const biometricToken = await generateBiometricToken();
// console.log("data........",biometricToken)
//       // Send the biometric token to the backend for verification
//       const response = await axios.post('https://your-backend-api.com/verify-biometrics', {
//         biometricToken,
//       });

//       if (response.data.success) {
//         Alert.alert('Login Successful', 'You are now logged in!');
//         // Navigate to the next screen or perform other actions here
//       } else {
//         Alert.alert('Authentication Failed', 'No matching biometric data found.');
//       }
//     } catch (error) {
//       console.error('Error sending biometric data:', error);
//       Alert.alert('Error', 'Failed to authenticate, please try again.');
//     }
//   };

//   // Function to generate a biometric token (this is just an example, you can use various methods)
//   const generateBiometricToken = async () => {
//     // In this case, we don't actually generate a token ourselves.
//     // We rely on the biometric authentication result provided by the device.
//     return new Promise((resolve, reject) => {
//       const rnBiometrics = new ReactNativeBiometrics();
  
//       // Attempt to authenticate via biometrics (fingerprint or face)
//       rnBiometrics
//         .simplePrompt({ promptMessage: 'Authenticate to log in' })
//         .then((resultObject) => {
//           const { success } = resultObject;
  
//           if (success) {
//             // On successful biometric authentication, return a success response
//             resolve('successful_authentication_token'); // You can customize this token or identifier
//           } else {
//             reject('Authentication failed. Please try again.');
//           }
//         })
//         .catch(() => {
//           reject('Biometric authentication was cancelled.');
//         });
//     });
//   };
  

//   return (
//     <View style={styles.container}>
//       <Button title="Login with Biometrics" onPress={handleBiometricLogin} />
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: '#f4f4f4',
//   },
// });

// export default BiometricLogin;


// import React from 'react';
// import { SafeAreaView } from 'react-native';
// import StepTracker from './src/steptracker';


// const App = () => {
//   return (
//     <SafeAreaView style={{ flex: 1 }}>
//       <StepTracker />
//     </SafeAreaView>
//   );
// };

// export default App;
