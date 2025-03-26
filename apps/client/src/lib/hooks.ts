'use client';
import { isEqual } from 'lodash';
import { useEffect, useLayoutEffect, useRef } from 'react';

export const useDeepCompareEffect = (
  callback: React.EffectCallback,
  dependencies: React.DependencyList,
) => {
  const currentDependenciesRef = useRef<React.DependencyList>([]);

  if (!isEqual(currentDependenciesRef.current, dependencies)) {
    currentDependenciesRef.current = dependencies;
  }

  useEffect(callback, [currentDependenciesRef.current]);
};

export const useDeepCompareLayoutEffect = (
  callback: React.EffectCallback,
  dependencies: React.DependencyList,
) => {
  const currentDependenciesRef = useRef<React.DependencyList>([]);

  if (!isEqual(currentDependenciesRef.current, dependencies)) {
    currentDependenciesRef.current = dependencies;
  }

  useLayoutEffect(callback, [currentDependenciesRef.current]);
};
