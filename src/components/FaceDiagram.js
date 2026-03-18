import React, { useState } from 'react';
import { View, PanResponder, StyleSheet } from 'react-native';
import { Button, SegmentedButtons } from 'react-native-paper';
import Svg, { Path, Ellipse, Circle, Line } from 'react-native-svg';
import { COLORS } from '../utils/theme';

const FACE_WIDTH = 300;
const FACE_HEIGHT = 400;

export default function FaceDiagram({ onSave }) {
  const [paths, setPaths] = useState([]);
  const [currentPath, setCurrentPath] = useState('');
  const [color, setColor] = useState('#D32F2F');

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
        setPaths(prev => [...prev, { d: currentPath, color }]);
        setCurrentPath('');
      }
    },
  });

  const clear = () => { setPaths([]); setCurrentPath(''); };

  const save = () => {
    const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" width="${FACE_WIDTH}" height="${FACE_HEIGHT}" viewBox="0 0 ${FACE_WIDTH} ${FACE_HEIGHT}">
      <rect width="100%" height="100%" fill="white"/>
      <ellipse cx="150" cy="180" rx="100" ry="130" stroke="#ccc" stroke-width="1.5" fill="none"/>
      <ellipse cx="110" cy="155" rx="18" ry="10" stroke="#ccc" stroke-width="1" fill="none"/>
      <ellipse cx="190" cy="155" rx="18" ry="10" stroke="#ccc" stroke-width="1" fill="none"/>
      <ellipse cx="150" cy="200" rx="10" ry="15" stroke="#ccc" stroke-width="1" fill="none"/>
      <line x1="120" y1="245" x2="180" y2="245" stroke="#ccc" stroke-width="1"/>
      ${paths.map(p => `<path d="${p.d}" stroke="${p.color}" stroke-width="3" fill="none"/>`).join('')}
    </svg>`;
    const base64 = btoa(svgContent);
    onSave?.(`data:image/svg+xml;base64,${base64}`);
  };

  const colors = [
    { value: '#D32F2F', label: '🔴' },
    { value: '#1976D2', label: '🔵' },
    { value: '#388E3C', label: '🟢' },
    { value: '#1A1A1A', label: '⚫' },
  ];

  return (
    <View style={styles.container}>
      <SegmentedButtons value={color} onValueChange={setColor} buttons={colors} style={styles.colorPicker} />
      <View style={[styles.canvas, { width: FACE_WIDTH, height: FACE_HEIGHT }]} {...panResponder.panHandlers}>
        <Svg width={FACE_WIDTH} height={FACE_HEIGHT}>
          {/* Face outline */}
          <Ellipse cx={150} cy={180} rx={100} ry={130} stroke="#ddd" strokeWidth={1.5} fill="none" />
          <Ellipse cx={110} cy={155} rx={18} ry={10} stroke="#ddd" strokeWidth={1} fill="none" />
          <Ellipse cx={190} cy={155} rx={18} ry={10} stroke="#ddd" strokeWidth={1} fill="none" />
          <Circle cx={110} cy={155} r={4} fill="#ddd" />
          <Circle cx={190} cy={155} r={4} fill="#ddd" />
          <Ellipse cx={150} cy={200} rx={10} ry={15} stroke="#ddd" strokeWidth={1} fill="none" />
          <Line x1={120} y1={245} x2={180} y2={245} stroke="#ddd" strokeWidth={1} />
          {/* Drawn paths */}
          {paths.map((p, i) => <Path key={i} d={p.d} stroke={p.color} strokeWidth={3} fill="none" />)}
          {currentPath ? <Path d={currentPath} stroke={color} strokeWidth={3} fill="none" /> : null}
        </Svg>
      </View>
      <View style={styles.buttons}>
        <Button mode="outlined" onPress={clear} compact>Clear</Button>
        <Button mode="contained" onPress={save} compact>Save Drawing</Button>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', marginVertical: 12 },
  canvas: { borderWidth: 1, borderColor: COLORS.border, borderRadius: 8, backgroundColor: '#fff', marginTop: 8 },
  colorPicker: { marginBottom: 4 },
  buttons: { flexDirection: 'row', gap: 12, marginTop: 8 },
});
