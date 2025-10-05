import MyInfo from "../grid/MyInfo/MyInfo";
import Table from "../grid/table/Table";
import './Dashboard.css'


function DashboardLayout() {
    return (
        <div className="grid-container">
            <div className="component">Component 1</div>
            <div className="component">Component 2</div>
            <div className="component">Component 3</div>
            <div className="component">Component 4</div>
            <div className="component large">  <Table /> </div>
            <div className="component">Component 6</div>
            <div className="component">
                <MyInfo />
            </div>
            <div className="component large">
                <Table />
            </div>
            <div className="component large">  <Table />  </div>
        </div>
    );
}

export default DashboardLayout;
