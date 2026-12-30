import { useState } from "react";
import { TabView, TabPanel } from "primereact/tabview";
import Banner from "../../components/common/Banner";
import OverviewPanel from "../../components/management/OverviewPanel";
import ProductsPanel from "../../components/management/ProductsPanel";
import CategoriesPanel from "../../components/management/CategoriesPanel";
import OrdersPanel from "../../components/management/OrdersPanel";
import ReviewsPanel from "../../components/management/ReviewsPanel";
import useAccountRequest from "../../hooks/useAccountRequest";

const tabs = ["overview", "products", "categories", "orders", "reviews"];


const ManagerPage = ({ initial = "overview" }) => {
    const { data, loading, error, retry } = useAccountRequest("catalog");
    const [catalog, setCatalog] = useState(null);
    const [active, setActive] = useState(Math.max(0, tabs.indexOf(initial)));

    if (data && data !== catalog) setCatalog(data);

    const shared = { catalog, loading, error, retry };
    return (
        <>
            <Banner title="Quản lý" />
            <div className="container py-10">
                <TabView activeIndex={active} onTabChange={(event) => setActive(event.index)}
                    renderActiveOnly={false}
                    panelContainerClassName="[&>.p-hidden]:hidden">
                    <TabPanel header="Tổng quan">
                        <OverviewPanel {...shared} goTo={(name) => setActive(tabs.indexOf(name))} />
                    </TabPanel>
                    <TabPanel header={`Sản phẩm${catalog ? ` (${catalog.products.length})` : ""}`}>
                        <ProductsPanel {...shared} />
                    </TabPanel>
                    <TabPanel header={`Danh mục${catalog ? ` (${catalog.categories.length})` : ""}`}>
                        <CategoriesPanel {...shared} />
                    </TabPanel>
                    <TabPanel header="Đơn hàng">
                        <OrdersPanel />
                    </TabPanel>
                    <TabPanel header="Đánh giá">
                        <ReviewsPanel />
                    </TabPanel>
                </TabView>
            </div>
        </>
    );
};

export default ManagerPage;
