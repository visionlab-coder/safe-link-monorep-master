// @ts-nocheck
import React, { useRef } from 'react';
import { View, StyleSheet, TouchableOpacity, Text, PanResponder } from 'react-native';
import { Svg, Path } from 'react-native-svg';

// Simple Signature Component using SVG
// In a real app, use 'react-native-signature-canvas' or similar
export default function SignaturePad({ onOK, onClear }: any) {
  const [paths, setPaths] = React.useState<string[]>([]);
  const [currentPath, setCurrentPath] = React.useState<string>('');
  
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderGrant: (evt) => {
        const { locationX, locationY } = evt.nativeEvent;
        setCurrentPath(`M${locationX},${locationY}`);
      },
      onPanResponderMove: (evt) => {
         const { locationX, locationY } = evt.nativeEvent;
         setCurrentPath((prev) => `${prev} L${locationX},${locationY}`);
      },
      onPanResponderRelease: () => {
         if (currentPath) {
            setPaths((prev) => [...prev, currentPath]);
            setCurrentPath(''); // Mock completion
         }
      },
    })
  ).current;

  return (
    <View style={styles.container}>
      <View style={styles.pad} {...panResponder.panHandlers}>
         <Svg style={StyleSheet.absoluteFill}>
            {paths.map((d, i) => (
              <Path key={i} d={d} stroke="black" strokeWidth={3} fill="none" />
            ))}
            <Path d={currentPath} stroke="black" strokeWidth={3} fill="none" />
         </Svg>
         {paths.length === 0 && currentPath === '' && (
            <Text style={styles.placeholder}>Sign Here (Draw with finger)</Text>
         )}
      </View>
      
      <View style={styles.actions}>
        <TouchableOpacity onPress={() => setPaths([])} style={styles.btnSecondary}>
            <Text style={styles.btnTextSec}>Clear</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={onOK} style={styles.btnPrimary}>
            <Text style={styles.btnTextPri}>Confirm Signature</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 10 },
    pad: { 
        flex: 1, backgroundColor: '#FFF', borderRadius: 10, 
        justifyContent: 'center', alignItems: 'center', overflow: 'hidden' 
    },
    placeholder: { color: '#CCC', fontSize: 20 },
    actions: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
    btnPrimary: { backgroundColor: '#FF5724', padding: 15, borderRadius: 8, flex: 1, marginLeft: 5, alignItems: 'center' },
    btnSecondary: { backgroundColor: '#333', padding: 15, borderRadius: 8, flex: 1, marginRight: 5, alignItems: 'center' },
    btnTextPri: { color: '#FFF', fontWeight: 'bold' },
    btnTextSec: { color: '#AAA' }
});
