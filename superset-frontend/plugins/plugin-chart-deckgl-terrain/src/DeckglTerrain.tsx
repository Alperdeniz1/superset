/*
 * Licensed to the Apache Software Foundation (ASF) under one
 * or more contributor license agreements.  See the NOTICE file
 * distributed with this work for additional information
 * regarding copyright ownership.  The ASF licenses this file
 * to you under the Apache License, Version 2.0 (the
 * "License"); you may not use this file except in compliance
 * with the License.  You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */

import React, { useCallback, useMemo, useState } from 'react';
import DeckGL from '@deck.gl/react';
import { TerrainLayer } from '@deck.gl/geo-layers';
import type { TerrainLayerProps } from '@deck.gl/geo-layers';
import { DeckglTerrainProps } from './types';

const DEFAULT_ELEVATION_DECODER = {
  rScaler: 6553.6,
  gScaler: 25.6,
  bScaler: 0.1,
  offset: -10000,
};

function getInitialViewState(bounds?: [number, number, number, number] | null) {
  if (bounds && bounds.length === 4) {
    const [left, bottom, right, top] = bounds;
    const longitude = (left + right) / 2;
    const latitude = (bottom + top) / 2;
    return {
      longitude,
      latitude,
      zoom: 11,
      pitch: 45,
      bearing: 0,
    };
  }
  return {
    longitude: -122.4,
    latitude: 37.74,
    zoom: 11,
    pitch: 45,
    bearing: 0,
  };
}

export default function DeckglTerrain(props: DeckglTerrainProps) {
  const {
    width,
    height,
    elevationData,
    texture,
    bounds = null,
  } = props;

  const [viewState, setViewState] = useState(() =>
    getInitialViewState(bounds),
  );

  const onViewStateChange = useCallback(
    ({ viewState: vs }: { viewState: Record<string, unknown> }) => {
      setViewState(vs as typeof viewState);
    },
    [],
  );

  const terrainLayer = useMemo(() => {
    if (!elevationData) return null;

    const layerProps: TerrainLayerProps = {
      id: 'terrain-layer',
      elevationData,
      elevationDecoder: DEFAULT_ELEVATION_DECODER,
      ...(texture && { texture }),
      ...(bounds && bounds.length === 4 && { bounds }),
    };

    return new TerrainLayer(layerProps);
  }, [elevationData, texture, bounds]);

  if (!elevationData) {
    return (
      <div
        style={{
          width,
          height,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#f5f5f5',
          color: '#666',
          fontSize: 14,
        }}
      >
        Configure elevation data URL in the control panel.
      </div>
    );
  }

  const layers = terrainLayer ? [terrainLayer] : [];

  return (
    <DeckGL
      width={width}
      height={height}
      viewState={viewState}
      onViewStateChange={onViewStateChange}
      controller
      layers={layers}
    />
  );
}
