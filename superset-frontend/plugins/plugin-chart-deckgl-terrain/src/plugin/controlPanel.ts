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

import { t, validateNonEmpty } from '@superset-ui/core';
import {
  ControlPanelConfig,
  getStandardizedControls,
  sharedControls,
} from '@superset-ui/chart-controls';

const config: ControlPanelConfig = {
  controlPanelSections: [
    {
      label: t('Query'),
      expanded: true,
      controlSetRows: [
        [
          {
            name: 'metric',
            config: {
              ...sharedControls.metric,
              label: t('Metric'),
              description: t(
                'Required by Superset. Pick any metric (e.g. count). Not used for terrain display.',
              ),
              validators: [validateNonEmpty],
            },
          },
        ],
      ],
    },
    {
      label: t('Data'),
      expanded: true,
      controlSetRows: [
        [
          {
            name: 'elevationData',
            config: {
              type: 'TextControl',
              label: t('Elevation Data URL'),
              renderTrigger: true,
              default: '',
              description: t(
                'URL of the elevation image (e.g. Mapzen Terrain Tiles). Use {x}, {y}, {z} for tiled URLs.',
              ),
              validators: [validateNonEmpty],
            },
          },
        ],
        [
          {
            name: 'texture',
            config: {
              type: 'TextControl',
              label: t('Texture URL'),
              renderTrigger: true,
              default: '',
              description: t(
                'Optional URL of the surface texture image. Leave empty for no texture.',
              ),
            },
          },
        ],
        [
          {
            name: 'bounds_left',
            config: {
              type: 'TextControl',
              label: t('Bounds Left (longitude)'),
              renderTrigger: true,
              isFloat: true,
              default: undefined,
              description: t(
                'Left bound of the bounding box [left, bottom, right, top]. Required for non-tiled elevation data.',
              ),
            },
          },
          {
            name: 'bounds_bottom',
            config: {
              type: 'TextControl',
              label: t('Bounds Bottom (latitude)'),
              renderTrigger: true,
              isFloat: true,
              default: undefined,
              description: t('Bottom bound of the bounding box.'),
            },
          },
        ],
        [
          {
            name: 'bounds_right',
            config: {
              type: 'TextControl',
              label: t('Bounds Right (longitude)'),
              renderTrigger: true,
              isFloat: true,
              default: undefined,
              description: t('Right bound of the bounding box.'),
            },
          },
          {
            name: 'bounds_top',
            config: {
              type: 'TextControl',
              label: t('Bounds Top (latitude)'),
              renderTrigger: true,
              isFloat: true,
              default: undefined,
              description: t('Top bound of the bounding box.'),
            },
          },
        ],
      ],
    },
  ],
  formDataOverrides: formData => ({
    ...formData,
    metric: getStandardizedControls().shiftMetric(),
  }),
};

export default config;
