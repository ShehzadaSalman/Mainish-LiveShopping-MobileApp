import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Svg, { Circle, Defs, LinearGradient as SvgGradient, Path, Polyline, Stop } from 'react-native-svg';

import ArrowRise from '../../../assets/icons/arrow-rise.svg';
import { sharedStyles } from './sharedStyles';

const CHART_W = 210;
const CHART_H = 130;
const CHART_PTS: [number, number][] = [
  [0, CHART_H * 0.82],
  [CHART_W * 0.3, CHART_H * 0.70],
  [CHART_W * 0.56, CHART_H * 0.35],
  [CHART_W * 0.83, CHART_H * 0.22],
  [CHART_W, CHART_H * 0.15],
];

function StreamViewsChart() {
  const pts = CHART_PTS.map(([x, y]) => `${x},${y}`).join(' ');
  const area = `M0,${CHART_H} ${CHART_PTS.map(([x, y]) => `L${x},${y}`).join(' ')} L${CHART_W},${CHART_H} Z`;

  return (
    <Svg width={CHART_W} height={CHART_H}>
      <Defs>
        <SvgGradient id="grad" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#E8453C" stopOpacity="0.18" />
          <Stop offset="1" stopColor="#E8453C" stopOpacity="0" />
        </SvgGradient>
      </Defs>
      <Path d={area} fill="url(#grad)" />
      <Polyline points={pts} fill="none" stroke="#E8453C" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      {CHART_PTS.map(([x, y], i) => (
        <Circle key={i} cx={x} cy={y} r={3.5} fill="#E8453C" />
      ))}
    </Svg>
  );
}

export function AnalyticsSection() {
  return (
    <View style={sharedStyles.section}>
      <View style={sharedStyles.sectionHeader}>
        <Text style={sharedStyles.sectionTitle}>Analytics</Text>
        <TouchableOpacity>
          <Text style={sharedStyles.sectionLink}>See More</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.analyticsCard}>
        <View style={styles.chartTopRow}>
          <View style={styles.chartTitleGroup}>
            <Text style={styles.chartLabel}>Stream Views</Text>
            <Text style={styles.chartValue}>2.3M</Text>
            <View style={styles.changeBadgeGreen}>
              <Text style={styles.changeBadgeGreenText}>+3.4%</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.periodPill}>
            <Text style={styles.periodPillText}>Monthly</Text>
            <Svg width={12} height={12} viewBox="0 0 12 12" fill="none">
              <Path d="M2.5 4.5L6 8L9.5 4.5" stroke="#101828" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
            </Svg>
          </TouchableOpacity>
        </View>

        <View style={styles.chartBody}>
          <View style={styles.yAxis}>
            {['750K', '600K', '450K', '300K', '150K'].map((lbl) => (
              <Text key={lbl} style={styles.axisLabel}>{lbl}</Text>
            ))}
          </View>
          <View style={{ flex: 1 }}>
            <StreamViewsChart />
            <View style={styles.xAxis}>
              {['Week 1', 'Week 2', 'Week 3', 'Week 4'].map((lbl) => (
                <Text key={lbl} style={styles.axisLabel}>{lbl}</Text>
              ))}
            </View>
          </View>
        </View>
      </View>

      <View style={styles.statColumn}>
        <View style={styles.statCard}>
          <View style={styles.statCardTop}>
            <Text style={styles.statCardLabel}>Total Revenue</Text>
            <View style={styles.statChangeRow}>
              <Text style={styles.statChangePositive}>+11.01%</Text>
              <ArrowRise width={14} height={14} />
            </View>
          </View>
          <Text style={styles.statCardValue}>$12,872</Text>
        </View>
        <View style={styles.statRow}>
          <View style={[styles.statCard, { flex: 1 }]}>
            <Text style={styles.statCardLabel}>Total Orders</Text>
            <Text style={styles.statCardValue}>220</Text>
          </View>
          <View style={[styles.statCard, { flex: 1 }]}>
            <Text style={styles.statCardLabel}>Total Likes</Text>
            <Text style={styles.statCardValue}>230.9K</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  analyticsCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F2F4F7',
    borderRadius: 16,
    padding: 14,
    gap: 14,
  },
  chartTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  chartTitleGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  chartLabel: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 14,
    lineHeight: 18,
    color: '#0C0C0C',
  },
  chartValue: {
    fontFamily: 'WorkSans_600SemiBold',
    fontSize: 16,
    color: '#0C0C0C',
  },
  changeBadgeGreen: {
    backgroundColor: '#D1FADF',
    borderRadius: 4,
    paddingHorizontal: 4,
    paddingVertical: 2,
  },
  changeBadgeGreenText: {
    fontFamily: 'WorkSans_400Regular',
    fontSize: 12,
    lineHeight: 16,
    color: '#12B76A',
  },
  periodPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    borderRadius: 16,
    paddingHorizontal: 7,
    paddingVertical: 4,
    gap: 4,
  },
  periodPillText: {
    fontFamily: 'WorkSans_400Regular',
    fontSize: 12,
    lineHeight: 16,
    color: '#101828',
  },
  chartBody: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
  },
  yAxis: {
    justifyContent: 'space-between',
    height: 130,
  },
  axisLabel: {
    fontFamily: 'WorkSans_400Regular',
    fontSize: 12,
    lineHeight: 16,
    color: '#0C0C0C',
  },
  xAxis: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  statColumn: {
    gap: 14,
  },
  statRow: {
    flexDirection: 'row',
    gap: 7,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F2F4F7',
    borderRadius: 16,
    padding: 21,
    gap: 7,
  },
  statCardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 4,
  },
  statCardLabel: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 16,
    lineHeight: 20,
    color: '#888888',
  },
  statChangeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statChangePositive: {
    fontFamily: 'WorkSans_400Regular',
    fontSize: 12,
    color: '#039855',
  },
  statCardValue: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 28,
    lineHeight: 30,
    color: '#0C0C0C',
  },
});
