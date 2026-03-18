import React, { useRef, useState } from 'react';
import { View, PanResponder, StyleSheet } from 'react-native';
import { Button } from 'react-native-paper';
import Svg, { Path } from 'react-native-svg';
import { COLORS } from '../utils/theme';

export default function SignatureCanvas({ onSave, width = 300, height = 150 }) {
  const [paths, setPaths] = useState([]);
  const [currentPath, setCurrentPath] = useState('');
  const offset = useRef({ x: 0, y: 0 });

  const panResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: () => true,
    onPanResponderGrant: (evt) => {
      const { locationX, locationY } = evt.nativeEvent;
      setCurrentPath(`M${locationX},${locationY}`);
    },
    onPanResponderMove: (evt) => {
      const { locationX, locationY } = evt.nativeEvent;
      setCurrentPath(prev => `${prev} L${locationX},${locationY}`);
    },
    onPanResponderRelease: () => {
      if (currentPath) {
        setPaths(prev => [...prev, currentPath]);
        setCurrentPath('');
      }
    },
  });

  const clear = () => { setPaths([]); setCurrentPath(''); };

  const save = () => {
    // Generate a simple SVG data URI as the signature
    const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
      <rect width="100%" height="100%" fill="white"/>
      ${paths.map(p => `<path d="${p}" stroke="#1A1A1A" stroke-width="2" fill="none"/>`).join('')}
    </svg>`;
    const base64 = btoa(svgContent);
    onSave?.(`data:image/svg+xml;base64,${base64}`);
  };

  return (
    <View style={styles.container}>
      <View style={[styles.canvas, { width, height }]} {...panResponder.panHandlers}>
        <Svg width={width} height={height}>
          {paths.map((p, i) => <Path key={i} d={p} stroke={COLORS.text} strokeWidth={2} fill="none" />)}
          {currentPath ? <Path d={currentPath} stroke={COLORS.text} strokeWidth={2} fill="none" /> : null}
        </Svg>
      </View>
      <View style={styles.buttons}>
        <Button mode="outlined" onPress={clear} compact>Clear</Button>
        <Button mode="contained" onPress={save} compact>Save Signature</Button>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', marginVertical: 12 },
  canvas: { borderWidth: 1, borderColor: COLORS.border, borderRadius: 8, backgroundColor: '#fff' },
  buttons: { flexDirection: 'row', gap: 12, marginTop: 8 },
});
