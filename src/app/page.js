
import React from "react";
import { Tabs, Collapse } from "antd";

const { TabPane } = Tabs;
const { Panel } = Collapse;

export default function TabsCollapsePage() {
  return (
    <div style={{ maxWidth: "800px", margin: "50px auto", padding: "20px", border: "1px solid #ddd", borderRadius: "10px" }}>
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>Tabs & Collapse Example</h1>
      
      <Tabs defaultActiveKey="1">
        <TabPane tab="Profile" key="1">
          <p>This is your Profile section.</p>
          <p>You can add profile details here.</p>
        </TabPane>

        <TabPane tab="Settings" key="2">
          <p>This is the Settings section.</p>
          <p>Manage your account preferences here.</p>
        </TabPane>

         <TabPane tab="Help" key="3">
          <h3>Frequently Asked Questions</h3>
          <Collapse accordion>
            <Panel header="FAQ 1" key="1">
              <p>This is the answer to FAQ 1. You can put any text here.</p>
            </Panel>
            <Panel header="FAQ 2" key="2">
              <p>This is the answer to FAQ 2. Add explanation here.</p>
            </Panel>
          </Collapse>
        </TabPane>
      </Tabs>
    </div>
  );
}
