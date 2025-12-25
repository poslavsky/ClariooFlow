import { FlowProvider, useFlow } from './context'
import TemplatesLanding from './pages/TemplatesLanding'
import CriteriaPage from './pages/CriteriaPage'
import VendorsPage from './pages/VendorsPage'
import ComparisonPage from './pages/ComparisonPage'

function AppContent() {
    const { flow, startExplore } = useFlow();

    return (
        <>
            {flow.step === 'templates' && (
                <TemplatesLanding
                    onExplore={startExplore}
                />
            )}
            {flow.step === 'criteria' && <CriteriaPage />}
            {flow.step === 'vendors' && <VendorsPage />}
            {flow.step === 'comparison' && <ComparisonPage />}
        </>
    );
}

function App() {
    return (
        <FlowProvider>
            <AppContent />
        </FlowProvider>
    )
}

export default App
