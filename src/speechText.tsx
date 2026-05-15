// import React, { useState, useEffect } from 'react';
// import { View, Text, Button, StyleSheet, TouchableHighlight } from 'react-native';
// import Voice, {
//     SpeechRecognizedEvent,
//     SpeechResultsEvent,
//     SpeechErrorEvent,
//   } from "@react-native-voice/voice";

// const SpeechToTextApp = () => {
//     const [recognized, setRecognized] = useState("");
//     const [pitch, setPitch] = useState("");
//     const [error, setError] = useState("");
//     const [end, setEnd] = useState("");
//     const [started, setStarted] = useState("");
//     const [results, setResults] = useState([]);
//     const [partialResults, setPartialResults] = useState([]);

//     useEffect(() => {
//         Voice.onSpeechStart = (e) => {
//           console.log("onSpeechStart: ", e);
//           setStarted("√");
//         };
      
//         Voice.onSpeechRecognized = (e) => {
//           console.log("onSpeechRecognized: ", e);
//           setRecognized("√");
//         };
      
//         Voice.onSpeechEnd = (e) => {
//           console.log("onSpeechEnd: ", e);
//           setEnd("√");
//         };
      
//         Voice.onSpeechError = (e) => {
//           console.log("onSpeechError: ", e);
//           setError(JSON.stringify(e.error));
//         };
      
//         Voice.onSpeechResults = (e) => {
//           console.log("onSpeechResults: ", e);
//           setResults(e.value);
//         };
      
//         Voice.onSpeechPartialResults = (e) => {
//           console.log("onSpeechPartialResults: ", e);
//           setPartialResults(e.value);
//         };
      
//         Voice.onSpeechVolumeChanged = (e) => {
//           console.log("onSpeechVolumeChanged: ", e);
//           setPitch(e.value);
//         };
      
//         return () => {
//           Voice.destroy().then(Voice.removeAllListeners);
//         };
//       }, []);

//       const startRecognizing = async () => {
//         try {
//           await Voice.start("en-US");
//         } catch (e) {
//           console.error(e);
//         }
//       };
      
//       const stopRecognizing = async () => {
//         try {
//           await Voice.stop();
//         } catch (e) {
//           console.error(e);
//         }
//       };
      
//       const cancelRecognizing = async () => {
//         try {
//           await Voice.cancel();
//         } catch (e) {
//           console.error(e);
//         }
//       };
      
//       const destroyRecognizer = async () => {
//         try {
//           await Voice.destroy();
//         } catch (e) {
//           console.error(e);
//         }
//         resetStates();
//       };
      
//       const resetStates = () => {
//         setRecognized("");
//         setPitch("");
//         setError("");
//         setStarted("");
//         setResults([]);
//         setPartialResults([]);
//         setEnd("");
//       };


//   return (
//     <View style={styles.container}>
//     <Text style={styles.welcome}>Welcome to React Native Voice!</Text>
//     <Text style={styles.instructions}>Press the button and start speaking.</Text>
//     {/* <Text style={styles.stat}>{`Started: ${started}`}</Text>
//     <Text style={styles.stat}>{`Recognized: ${recognized}`}</Text>
//     <Text style={styles.stat}>{`Pitch: ${pitch}`}</Text> */}
//     <Text style={styles.stat}>{`Error: ${error}`}</Text> 
//     {/* <Text style={styles.stat}>Results</Text>
//     {results.map((result, index) => (
//       <Text key={`result-${index}`} style={styles.stat}>{result}</Text>
//     ))}
//     {/* <Text style={styles.stat}>Partial Results</Text>
//     {partialResults.map((result, index) => (
//       <Text key={`partial-result-${index}`} style={styles.stat}>{result}</Text>
//     ))}
//     <Text style={styles.stat}>{`End: ${end}`}</Text> */}
  
//     <TouchableHighlight onPress={startRecognizing}>
//       <Text style={styles.action}>Start</Text>
//     </TouchableHighlight>
//     <TouchableHighlight onPress={stopRecognizing}>
//       <Text style={styles.action}>Stop Recognizing</Text>
//     </TouchableHighlight>
//     <TouchableHighlight onPress={cancelRecognizing}>
//       <Text style={styles.action}>Cancel</Text>
//     </TouchableHighlight>
//     <TouchableHighlight onPress={destroyRecognizer}>
//       <Text style={styles.action}>Destroy</Text>
//     </TouchableHighlight>
//   </View>
//   );
// };

// const styles = StyleSheet.create({
//     container: {
//       flex: 1,
//       justifyContent: "center",
//       alignItems: "center",
//       backgroundColor: "#F5FCFF",
//       marginTop: 33,
//     },
//     welcome: {
//       fontSize: 20,
//       textAlign: "center",
//       margin: 10,
//     },
//     action: {
//       textAlign: "center",
//       color: "#0000FF",
//       marginVertical: 5,
//       fontWeight: "bold",
//     },
//     instructions: {
//       textAlign: "center",
//       color: "#333333",
//       marginBottom: 5,
//     },
//     stat: {
//       textAlign: "center",
//       color: "#B0171F",
//       marginBottom: 1,
//     },
//   });

// export default SpeechToTextApp;





// import { View, Text, SafeAreaView, ScrollView, TouchableOpacity, Dimensions, PermissionsAndroid, Linking, Platform, KeyboardAvoidingView, TouchableWithoutFeedback, Keyboard, } from 'react-native'
// import React, { useContext, useEffect, useRef, useState } from 'react'



// import { Center, Modal } from 'native-base';


// import { MicroPhoneIcon } from '../../components/tabNavIcon/AssociateIconFile';
// import Voice from '@react-native-voice/voice'




// import LinearGradient from 'react-native-linear-gradient';
// //import Geocode from 'react-geocode';

// import { check, PERMISSIONS, RESULTS, request, requestMultiple } from 'react-native-permissions';



// const requestAudioPermission = async () => {
//   try {
//     const granted = await PermissionsAndroid.request(
//       PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
//       {
//         title: 'Record Audio',
//         message: 'Can we access your recording?',
//         buttonNeutral: 'Ask Me Later',
//         buttonNegative: 'Cancel',
//         buttonPositive: 'OK',
//       },
//     );
//     console.log('granted', granted);
//     if (granted === 'granted') {
//       console.log('You can Record audio');
//       return true;
//     } else {
//       console.log('You cannot Record audio');
//       return false;
//     }
//   } catch (err) {
//     return false;
//   }
// };
// const { width, height } = Dimensions.get('window')
// const CARD_HEIGHT = 220;
// const CARD_WIDTH = width * 0.8;
// const SPACING_CARD = width * 0.1 - 10;

// const MapsScreen = ({ navigation }: MapsScreenProps) => {
//   const netInfo = useNetInfo();
//   const theme = useTheme()
//   const ref = useRef();
//   const _map = React.useRef<MapView>(null);
//   const _scrollView = React.useRef(null);
//   const [startPort, setStartPort] = useState(false)
//   const [start, setStart] = useState<any>(false)
//   const [locationDefault, setLocationDefault] = React.useState('');
//   const [searchText, setSearchText] = useState<any>()
//   const [data, setData] = useState<any>()
//   const [modalAudioVisible, setModalAudioVisible] = useState(false);
//   const [modalMicroPhone, setModalMicroPhone] = useState(false);
//   const { userDetails, userToken }: any = useContext(AuthContext)
//   const [destination, setDestination] = useState<any>({
//     latitude: 25.1972,
//     longitude: 55.2744,
//     latitudeDelta: 0.0922,
//     longitudeDelta: 0.0421,
//   })
//   const [location, setLocation] = React.useState<any>('');
//   const [modalVisible, setModalVisible] = useState(false);
//   const [inputFocus, setInputFocus] = useState(false);
//   const [startDestination, setStartDestination] = useState<any>({
//     latitude: 22.71956,
//     longitude: 75.857727,
//     latitudeDelta: 0.0922,
//     longitudeDelta: 0.0421,
//   })

 


  


  



 


//   useEffect(() => {
//     if (start == true) {
//       StartRecord()
//     }
//     if (start == false) {
//       stopRecord()
//     }
//   }, [start])


//   useFocusEffect(
//     React.useCallback(() => {
//       Voice.onSpeechStart = onSpeechStartHandler;
//       Voice.onSpeechEnd = onSpeechEndHandler;
//       Voice.onSpeechResults = onSpeechResultsHandler;

//       return () => {
//         Voice.destroy().then(Voice.removeAllListeners)
//       }
//     }, []),
//   )

//   const onSpeechStartHandler = (e) => {
//     console.log("first", e)
//   }
//   const onSpeechEndHandler = (e) => {
//     console.log("se", e)
//   }
//   const onSpeechResultsHandler = (e) => {
//     let textReco = e?.value[0]
//     setSearchText(textReco)
//     console.log("th", e)
//     setStart(false)
//   }

//   const StartRecord = async () => {
//     try {
//       await Voice.start('en-US')
//     } catch (error) {
//       console.log(error);
//     }
//   }
//   const stopRecord = async () => {
//     try {
//       await Voice.stop()
//     } catch (error) {
//       console.log(error);
//     }
//   }
//   useEffect(() => {
//     console.log("111111");
//     ref.current?.setAddressText(searchText);
//   }, [searchText]);

//   const getVoiceSearch = async () => {
//     // setStart(!start)
//     if (Platform.OS == 'ios') {
//       request(PERMISSIONS.IOS.SPEECH_RECOGNITION).then(async (result) => {
//         console.log(result);
//         const res = await check(PERMISSIONS.IOS.SPEECH_RECOGNITION);
//         console.log("res", res)
//         if (res === RESULTS.GRANTED) {
//           request(PERMISSIONS.IOS.MICROPHONE).then(async (result) => {

//             const res = await check(PERMISSIONS.IOS.MICROPHONE);
//             console.log("ressss22", res)
//             if (res === RESULTS.GRANTED) {
//               setStart(!start)

//             } else if (res === RESULTS.DENIED || res === RESULTS.BLOCKED) {
//               console.log(res);
//               setModalMicroPhone(true);
//             }
//           });
//           // setStart(!start)

//         } else if (res === RESULTS.DENIED || res === RESULTS.BLOCKED) {
//           console.log(res);
//           setModalAudioVisible(true);
//         }
//       });

//     } else {
//       const result = requestAudioPermission();
//       result.then((res: any) => {
//         console.log('res is:', res);
//         PermissionsAndroid.check(
//           PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
//         ).then(response => {
//           if (response == false) {
//             setModalAudioVisible(true);
//           } else {
//             setStart(!start)
//           }
//         });
//       });
//     }
//   };





//   return (
//     <SafeAreaView style={{ flex: 1, flexDirection: 'column', backgroundColor: Colors.boxfadeWhite }}>
//       <View style={{ flex: 1, }}>
//         <TouchableWithoutFeedback style={{ flex: 1 }} onPress={Keyboard.dismiss} >
//           <View>
//             {
//               netInfo.isConnected == false && (
//                 <InternetModal setInternet={()=>console.log('jsjs')} />
//               )
//             }
          
//           </View>
//         </TouchableWithoutFeedback>
       
             
     
//         <Center >
//           <Modal isOpen={modalAudioVisible} onClose={() => setModalAudioVisible(false)} bgColor={'rgba(0,0,0,0.6)'} flex={1} animationPreset={'fade'}>
//             <View style={styles.permissionContainer}>
//               <View style={styles.centerBox}>
//                 <Text style={styles.permissionHeading}>Please give Speech Recognition access</Text>
//                 <Text style={styles.permissionTextDesc}>Allow keen app access to your Speech Recognition for audio record. Tap settings > Permissions, and Speech Recognition on </Text>
//                 <View style={styles.actionBox}>
//                   <TouchableOpacity onPress={() => setModalAudioVisible(false)}>
//                     <Text style={styles.actionText}>Not now</Text>
//                   </TouchableOpacity>
             
       
//  <Center >
//      <Modal isOpen={modalAudioVisible} onClose={() => setModalAudioVisible(false)} bgColor={'rgba(0,0,0,0.6)'} flex={1} animationPreset={'fade'}>
//         <View style={styles.permissionContainer}>
//          <View style={styles.centerBox}>
//                <Text style={styles.permissionHeading}>Please give Speech Recognition access</Text>
//                 <Text style={styles.permissionTextDesc}>Allow keen app access to your Speech Recognition for audio record. Tap settings > Permissions, and Speech Recognition on </Text>
//                 <View style={styles.actionBox}>
//                <TouchableOpacity onPress={() => setModalAudioVisible(false)}>
//                     <Text style={styles.actionText}>Not now</Text>
//                  </TouchableOpacity>
//                  </Modal>
//        </Center>
     
//           {/* <Modal isOpen={modalMicroPhone} onClose={()  {/* <TouchableOpacity style={{ width: "80%", height: 58, backgroundColor: Colors.white, justifyContent: 'center', alignItems: 'center', borderRadius: 24, borderWidth: 1, borderColor: Colors.splashBlue, marginBottom: ms(13.5), alignSelf: 'center', }} onPress={() =>
//             setStartDestination({
//               latitude: destination?.latitude,
//               longitude: destination?.longitude,
//               latitudeDelta: 0.0922,
//               longitudeDelta: 0.0421,
//             })}>
//             <Text style={{ fontFamily: 'Cera Pro Medium', color: Colors.black, fontSize: 14, textAlign: 'center', }}>Start</Text>
//           </TouchableOpacity> */} */}
            


       
  
  
//         <Center >
//           <Modal isOpen={modalAudioVisible} onClose={() => setModalAudioVisible(false)} bgColor={'rgba(0,0,0,0.6)'} flex={1} animationPreset={'fade'}>
//             <View style={styles.permissionContainer}>
//               <View style={styles.centerBox}>
//                 <Text style={styles.permissionHeading}>Please give Speech Recognition access</Text>
//                 <Text style={styles.permissionTextDesc}>Allow keen app access to your Speech Recognition for audio record. Tap settings > Permissions, and Speech Recognition on </Text>
//                 <View style={styles.actionBox}>
//                   <TouchableOpacity onPress={() => setModalAudioVisible(false)}>
//                     <Text style={styles.actionText}>Not now</Text>
//                   </TouchableOpacity>
//                   <TouchableOpacity onPress={() => {
//                     setModalAudioVisible(false)
//                     Linking.openSettings()
//                   }}>
//                     <Text style={styles.actionText}>Settings</Text>
//                   </TouchableOpacity>
//                 </View>
//               </View>
//             </View>
//           </Modal>
//         </Center>
//         <Center >
//           <Modal isOpen={modalMicroPhone} onClose={() => setModalMicroPhone(false)} bgColor={'rgba(0,0,0,0.6)'} flex={1} animationPreset={'fade'}>
//             <View style={styles.permissionContainer}>
//               <View style={styles.centerBox}>
//                 <Text style={styles.permissionHeading}>Please give Microphone access</Text>
//                 <Text style={styles.permissionTextDesc}>Allow keen app access to your Microphone for audio record. Tap settings > Permissions, and Microphone on </Text>
//                 <View style={styles.actionBox}>
//                   <TouchableOpacity onPress={() => setModalMicroPhone(false)}>
//                     <Text style={styles.actionText}>Not now</Text>
//                   </TouchableOpacity>
//                   <TouchableOpacity onPress={() => {
//                     setModalMicroPhone(false)
//                     Linking.openSettings()
//                   }}>
//                     <Text style={styles.actionText}>Settings</Text>
//                   </TouchableOpacity>
//                 </View>
//               </View>
//             </View>
//           </Modal>
//         </Center>
//       </View>
//     </SafeAreaView>
//   )
// }

// export default MapsScreen

import React, { useState, useEffect } from 'react';
import { SafeAreaView, View, Text, TouchableOpacity } from 'react-native';
import Voice from '@react-native-voice/voice';

const SpeechToTextScreen = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [result, setResult] = useState('');

  useEffect(() => {
    Voice.onSpeechStart = onSpeechStart;
    Voice.onSpeechEnd = onSpeechEnd;
    Voice.onSpeechResults = onSpeechResults;

    return () => {
      Voice.destroy().then(Voice.removeAllListeners);
    };
  }, []);

  const onSpeechStart = (e) => {
    console.log('Speech started', e);
  };

  const onSpeechEnd = (e) => {
    console.log('Speech ended', e);
  };

  const onSpeechResults = (e) => {
    setResult(e.value[0]);
    console.log('Speech result:', e.value[0]);
  };

  const startRecording = async () => {
    try {
      await Voice.start('en-US');
      setIsRecording(true);
    } catch (error) {
      console.error('Error starting voice recognition:', error);
    }
  };

  const stopRecording = async () => {
    try {
      await Voice.stop();
      setIsRecording(false);
    } catch (error) {
      console.error('Error stopping voice recognition:', error);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <View>
        <Text>Speech-to-Text</Text>
        <TouchableOpacity onPress={isRecording ? stopRecording : startRecording}>
          <Text style={{ fontSize: 18, color: 'blue' }}>
            {isRecording ? 'Stop Recording' : 'Start Recording'}
          </Text>
        </TouchableOpacity>
        <Text style={{ marginTop: 20, fontSize: 16, color: 'gray' }}>
          {result ? `Recognized text: ${result}` : 'No speech recognized yet.'}
        </Text>
      </View>
    </SafeAreaView>
  );
};

export default SpeechToTextScreen;
