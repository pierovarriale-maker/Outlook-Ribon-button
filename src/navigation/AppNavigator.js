import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import CourseGuideScreen from '../screens/CourseGuideScreen';
import HoleDetailScreen from '../screens/HoleDetailScreen';
import ScorecardScreen from '../screens/ScorecardScreen';
import RulesScreen from '../screens/RulesScreen';
import PerformanceScreen from '../screens/PerformanceScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const CourseGuideStack = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name="CourseGuideList" component={CourseGuideScreen} options={{ title: 'Guida al Campo' }} />
      <Stack.Screen name="HoleDetail" component={HoleDetailScreen} />
    </Stack.Navigator>
  );
};

const AppNavigator = () => {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Guida al Campo" component={CourseGuideStack} />
      <Tab.Screen name="Segnapunti" component={ScorecardScreen} />
      <Tab.Screen name="Performance" component={PerformanceScreen} />
      <Tab.Screen name="Regole" component={RulesScreen} />
    </Tab.Navigator>
  );
};

export default AppNavigator;
