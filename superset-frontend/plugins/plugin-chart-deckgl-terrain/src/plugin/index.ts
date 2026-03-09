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

import { t, ChartMetadata, ChartPlugin } from '@superset-ui/core';
import buildQuery from './buildQuery';
import controlPanel from './controlPanel';
import transformProps from './transformProps';
import thumbnail from '../images/thumbnail.png';
import { DeckglTerrainFormData } from '../types';

const metadata = new ChartMetadata({
  category: t('Map'),
  description: t(
    'Renders 3D terrain mesh from elevation data (e.g. Mapzen Terrain Tiles). Supports tiled and single-image elevation sources.',
  ),
  name: t('Deck.gl Terrain'),
  tags: [t('3D'), t('Geo'), t('deck.gl'), t('Terrain')],
  thumbnail,
});

export default class DeckglTerrainChartPlugin extends ChartPlugin<DeckglTerrainFormData> {
  constructor() {
    super({
      buildQuery,
      controlPanel,
      loadChart: () => import('../DeckglTerrain'),
      metadata,
      transformProps,
    });
  }
}
