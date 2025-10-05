import React, { useState } from 'react';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import Tab1 from './Tab1';
import Tab2 from './Tab2';
import Tab3 from './Tab3';
import Tab4 from './Tab4';
import Tab5 from './Tab5';
import Tab6 from './Tab6';
import Tab7 from './Tab7';
import Tab8 from './Tab8';
import Tab9 from './Tab9';
import './Tabs.css';

const TabComponent = () => {
    return (
        <Tabs>
            <TabList>
                <Tab>Tab 1</Tab>
                <Tab>Tab 2</Tab>
                <Tab>Tab 3</Tab>
                <Tab>Tab 4</Tab>
                <Tab>Tab 5</Tab>
                <Tab>Tab 6</Tab>
                <Tab>Tab 7</Tab>
                <Tab>Tab 8</Tab>
                <Tab>Tab 9</Tab>
            </TabList>

            <TabPanel>
                <Tab1 />
            </TabPanel>
            <TabPanel>
                <Tab2 />
            </TabPanel>
            <TabPanel>
                <Tab3 />
            </TabPanel>
            <TabPanel>
                <Tab4 />
            </TabPanel>
            <TabPanel>
                <Tab5 />
            </TabPanel>
            <TabPanel>
                <Tab6 />
            </TabPanel>
            <TabPanel>
                <Tab7 />
            </TabPanel>
            <TabPanel>
                <Tab8 />
            </TabPanel>
            <TabPanel>
                <Tab9 />
            </TabPanel>
        </Tabs>
    );
};

export default TabComponent;
