import React, { useState } from 'react';
import { Slider } from '@mui/material';
import Matrix from './Matrix';
import './App.css';
import github from './github.svg';
import few from './few.jpg';
import fig01 from './fig01.png';
import fig02 from './fig02.png';

// Application:  Proportional Highlighting
const App = () => {
    
    // Create state.
    const percentSelectedDefault = 0.5;
    const [ percentSelectedBar,     setPercentSelectedBar       ] = useState( percentSelectedDefault );
    const [ percentSelectedStacked, setPercentSelectedStacked   ] = useState( percentSelectedDefault );
    const [ percentSelectedTreemap, setPercentSelectedTreemap   ] = useState( percentSelectedDefault );
    const [ percentSelectedPie,     setPercentSelectedPie       ] = useState( percentSelectedDefault );
    const [ percentSelectedBubble,  setPercentSelectedBubble    ] = useState( percentSelectedDefault );
    const [ percentSelectedArea,    setPercentSelectedArea      ] = useState( percentSelectedDefault );
    const [ percentSelectedMap,     setPercentSelectedMap       ] = useState( percentSelectedDefault );
    const [ percentSelectedLinear,  setPercentSelectedLinear    ] = useState( percentSelectedDefault );
    const [ percentSelectedSmall,   setPercentSelectedSmall     ] = useState( percentSelectedDefault );
    const [ percentSelectedMixed,   setPercentSelectedMixed     ] = useState( percentSelectedDefault );
    
    // Format percentage values.
    const percentFormat = ( value ) => ( Math.round( value * 100 ) + "%" );
    
    // Return the component.
    return (
        <div className="Column">
            <div className="Description">
                <h1>Proportional Highlighting&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<a href="https://github.com/hemanrobinson/proportional-highlighting/"><img className="icon" title="Code Shared on GitHub" alt="Code Shared on GitHub" src={github}/></a></h1>
                <p>
                The technique of highlighting linked views was originally focused on scatter plots in which each point displayed one row of data (Newton, 1978; McDonald, 1982; Becker and Cleveland, 1987; Stuetzle, 1987). Visualizations of aggregated data, such as bar charts and histograms, can support this technique through <strong><em>proportional highlighting</em></strong>. In the example below, the darkened portions of the bars represent selected rows, so that the bars show the proportions of selected rows to all rows.
                </p>
                <p className="center">
                    <img title="Proportional Highlighting in a Bar Chart" alt="Proportional Highlighting in a Bar Chart" src={fig01} className="border"/>
                </p>
                <p>
                Development of a new web-based visualization framework provided an opportunity to explore this design space. The contributions of this study are a set of general design principles for proportional highlighting and specific design patterns for visualizations used in business applications. Design patterns include the line plot and box plot described by <a href="http://www.perceptualedge.com/">Stephen Few</a> (2016) as <a href="https://www.perceptualedge.com/blog/?p=2258">outstanding problems</a>.
                </p>
                <p className="center">
                    <a href="http://www.perceptualedge.com/"><img title="Stephen Few" alt="Stephen Few" src={few}/></a>
                </p>
                <p>
                Few wrote one of the best <a href="https://www.perceptualedge.com/articles/visual_business_intelligence/coordinated_highlighting_in_context.pdf">explanations</a> of proportional highlighting, suggested design patterns, and argued strongly for the technique: “It’s hard to imagine a situation when proportional highlighting isn’t significantly superior” (Few, 2010).
                </p>
            </div>
            
            <div className="Description">
                <h2>User Interface</h2>
                <h3>Design Principles</h3>
                <p>
                The design patterns in this study follow four general principles.
                </p>
                <h4>A. Highlight All Visualizations</h4>
                <p>
                For a visualization system to display maximum information and a consistent user interface, all visualizations must support highlighting. This study includes visualizations of aggregated data commonly used in business, including bar charts, histograms, bullet charts, heatmaps, treemaps, pie charts, doughnut charts, bubble plots, area plots, maps, radar charts, line plots, scatter plots, and box plots. Not included are visualizations in which marks represent individual rows, such as Gantt charts. These visualizations are used in business, but their highlighting is not proportional: their marks can only be highlighted on or off, so they are not described here.
                </p>
                <h4>B. Highlight All Marks</h4>
                <p>
                To display maximum information in a consistent user interface, all marks must support highlighting. Small marks lack sufficient area to highlight proportions, but they can be highlighted <strong><em>if any rows they represent are selected</em></strong>. This displays as much information as we can in a small area -- much better than doing nothing -- and enables highlighting of all marks.
                </p>
                <h4>C. Provide Multiple Highlighting Modes</h4>
                <p>
                There are many ways to highlight marks, using hue, saturation, value, transparency, blur, size, position, motion, and halo effects. This study describes multiple highlighting modes, but limits its use of color to darkening the selected area.
                </p>
                <p>
                That is sufficient to illustrate these design patterns, but color affords many other highlighting modes. JMP's highlighting modes include brightening the existing color, dimming the non-highlighted area, or using a designated highlighting color (JMP, 2024). MANET and Mondrian highlight consistently in red, a color that naturally focuses the user's attention (Unwin et al., 1996; Theus and Urbanek, 2009).
                </p>
                <p>
                No single highlighting mode is superior in all cases, so it’s best to provide multiple modes and give the user their choice.
                </p>
                <h4>D. Display both Proportions and Statistics</h4>
                <p>
                Visualizations used in business commonly display univariate statistics, such as frequency, sum, mean, maximum, and quantiles. For example, visualizations may show the number of employees per department, average sales per region, or total profits per product.
                </p>
                <p>
                Proportional highlighting shows the ratio of selected rows to all rows. So, when the statistic is a simple frequency count, the highlighted portion represents the value of that statistic for the selected rows. The highlighted portion generally does not represent the value of statistics other than frequency. That raises the question of whether to decorate the visualization with additional marks in order to show the statistics. There are several arguments against this.
                </p>
                <p>
                First, decorating with additional marks works well for some statistics, but it does not generalize well. For example, a mean of selected rows might be less than the mean of all rows -- or it might be much greater, and thus well off the scale. Rescaling may require extra steps from the user and would create a visualization different from the original intent.
                </p>
                <p>
                Furthermore, some visualizations represent multiple statistics. This includes box plots, bar charts with overlaid lines, and stacked variants of bar charts, line plots, and area plots. In such cases, adding marks to display all the statistics can create a complex visualization that distracts from the original purpose.
                </p>
                <p>
                Finally, users presumably do proportional highlighting because they are interested in proportions. As a secondary interest, statistics should be available but not obtrusive, consistent with Shneiderman’s principle of “Details on Demand” (Shneiderman, 1996).
                </p>
                <p>
                For all these reasons, the design patterns in this study highlight the proportion of selected rows, and present statistics for selected rows and all rows in hover tips. This combination of highlighting and hover tips enables users to estimate proportions quickly and view precise statistics as needed, as shown in the example below.
                </p>
                <p className="center">
                    <img title="Proportional Highlighting and Hover Tips" alt="Proportional Highlighting and Hover Tips" src={fig02} className="border"/>
                </p>
                <h3>Design Patterns</h3>
                <p>
                Design patterns for proportional highlighting can be classified by the shapes of the marks in each visualization. In the examples for each mark shape, use the sliders to adjust the percentage of data rows selected.
                </p>
                <table>
                    <thead>
                        <tr>
                            <th>Mark Shapes</th><th>Visualizations</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Rectangular Marks</td><td>Bar Charts, Histograms, Bullet Charts, Heatmaps, Treemaps</td>
                        </tr>
                        <tr>
                            <td>Circular Marks</td><td>Bubble Plots, Pie Charts, Doughnut Charts</td>
                        </tr>
                        <tr>
                            <td>Complex Marks</td><td>Area Plots, Maps, Radar Charts</td>
                        </tr>
                        <tr>
                            <td>Linear Marks</td><td>Line Plots, Overlaid Lines</td>
                        </tr>
                        <tr>
                            <td>Small Marks</td><td>Scatter Plots, Overlaid Points</td>
                        </tr>
                        <tr>
                            <td>Mixed Marks</td><td>Box Plots</td>
                        </tr>
                    </tbody>
                </table>
                <h4>A. Rectangular Marks</h4>
                <p>
                Rectangular marks are familiar in bar charts and histograms. Traditionally, the origin of the highlighted portion is at zero on the response axis. The <strong><em>response axis</em></strong> displays the statistic calculated on the dependent variable: frequency, sum, mean, etc. The response axis may be vertical or horizontal.
                </p>
                <Matrix type="bar" percentSelected={percentSelectedBar} />
            </div>
            <div className="GridControls">
                <label>Selected Rows:</label>
                <Slider defaultValue={ percentSelectedDefault } step={ 0.01 } min={ 0 } max={ 1 }
                    valueLabelDisplay="auto" valueLabelFormat={percentFormat}
                    onChange={( event, value ) => { Matrix.clear(); setPercentSelectedBar( value ); }} />
            </div>
            <div className="Description">
                <p>
                For stacked bars, the origin of the highlighted portion of the first segment is at zero. The origin for all other segments is at the termination of the previous segment, the segments being ordered starting at zero on the response axis. This meets users' expectations of the highlighted portions growing away from zero, consistently with the bars, in either a positive or negative direction.
                </p>
                <Matrix type="stacked" percentSelected={percentSelectedStacked} />
            </div>
            <div className="GridControls">
                <label>Selected Rows:</label>
                <Slider defaultValue={ percentSelectedDefault } step={ 0.01 } min={ 0 } max={ 1 }
                    valueLabelDisplay="auto" valueLabelFormat={percentFormat}
                    onChange={( event, value ) => { Matrix.clear(); setPercentSelectedStacked( value ); }} />
            </div>
            <div className="Description">
                <p>
                Rectangular marks also appear in visualizations with no response axis, such as heatmaps and treemaps. In such cases, the origin of the highlighted portion is at the bottom of the mark. This meets the expectations of users, who are familiar with a glass of water and other containers that fill from the bottom.
                </p>
                <Matrix type="treemap" percentSelected={percentSelectedTreemap} />
            </div>
            <div className="GridControls">
                <label>Selected Rows:</label>
                <Slider defaultValue={ percentSelectedDefault } step={ 0.01 } min={ 0 } max={ 1 }
                    valueLabelDisplay="auto" valueLabelFormat={percentFormat}
                    onChange={( event, value ) => { Matrix.clear(); setPercentSelectedTreemap( value ); }} />
            </div>
            <div className="Description">
                <p>
                This pattern can be used in any visualization with rectangular marks, including bar charts, histograms, bullet charts, heatmaps, and treemaps.
                </p>
                <h4>B. Circular Marks</h4>
                <p>
                Because rectangular marks have constant width, judging their proportions requires comparing only lengths, not areas. So, in theory, rectangular marks should outperform circular marks. For this reason and others, authorities argue that “pie charts should never be used” (Tufte, 1983).</p>
                <p>
                Yet pie charts continue to be used, as do doughnut charts and bubble plots. Accordingly, this section offers design patterns for proportionally highlighting circular marks.
                </p>
                <p>
                It’s reasonable to expect comparing areas to be easier when the areas have similar shapes. Circular marks afford two ways to achieve this: highlighting outward, from an origin at the minimum radius; or sweeping around the circle, from an origin at an angle. The example below compares bubbles using both highlighting modes.
                </p>
                <Matrix type="bubble" percentSelected={percentSelectedBubble} />
            </div>
            <div className="GridControls">
                <label>Selected Rows:</label>
                <Slider defaultValue={ percentSelectedDefault } step={ 0.01 } min={ 0 } max={ 1 }
                    valueLabelDisplay="auto" valueLabelFormat={percentFormat}
                    onChange={( event, value ) => { Matrix.clear(); setPercentSelectedBubble( value ); }} />
            </div>
            <div className="Description">
                <p>
                For bubbles, an origin at an angle may perform better, because it only requires estimating a single angle, rather than comparing two areas. An origin at the top, bottom, left, or right facilitates estimation <a href="https://www.perceptualedge.com/articles/visual_business_intelligence/save_the_pies_for_dessert.pdf">(Few, 2007)</a>.
                </p>
                <p>
                For pie and doughnut charts, the best highlighting mode may depend on the number and size of the slices. If the radial distance is greater than most of the arc lengths, highlighting from the minimum radius may facilitate judging proportions. If the reverse is true, highlighting from an angle may perform better. The example below shows pie and doughnut charts using both highlighting modes.
                </p>
                <Matrix type="pie" percentSelected={percentSelectedPie} />
            </div>
            <div className="GridControls">
                <label>Selected Rows:</label>
                <Slider defaultValue={ percentSelectedDefault } step={ 0.01 } min={ 0 } max={ 1 }
                    valueLabelDisplay="auto" valueLabelFormat={percentFormat}
                    onChange={( event, value ) => { Matrix.clear(); setPercentSelectedPie( value ); }} />
            </div>
            <div className="Description">
                <p>
                These patterns can be used in any visualization with circular marks, including bubble plots, pie charts, and doughnut charts.
                </p>
                <h4>C. Complex Marks</h4>
                <p>
                In shapes more complex than rectangles and circles, comparing areas becomes more difficult. Comparing lengths is a simpler task.
                </p>
                <p>
                In area plots, comparing lengths also supports a consistent user experience. As in bar charts, the highlighting origin is at zero on the response axis or at the termination of the previous area. The example below shows consistent highlighting in area plots and bar charts.
                </p>
                <Matrix type="area" percentSelected={percentSelectedArea} />
            </div>
            <div className="GridControls">
                <label>Selected Rows:</label>
                <Slider defaultValue={ percentSelectedDefault } step={ 0.01 } min={ 0 } max={ 1 }
                    valueLabelDisplay="auto" valueLabelFormat={percentFormat}
                    onChange={( event, value ) => { Matrix.clear(); setPercentSelectedArea( value ); }} />
            </div>
            <div className="Description">
                <p>
                Maps can be highlighted similarly, using linear interpolation between the minimum and maximum latitude, with origin at the minimum. Linear interpolation can be effective even when map shapes are not contiguous, as shown in the example below.
                </p>
                <Matrix type="map" percentSelected={percentSelectedMap} />
            </div>
            <div className="GridControls">
                <label>Selected Rows:</label>
                <Slider defaultValue={ percentSelectedDefault } step={ 0.01 } min={ 0 } max={ 1 }
                    valueLabelDisplay="auto" valueLabelFormat={percentFormat}
                    onChange={( event, value ) => { Matrix.clear(); setPercentSelectedMap( value ); }} />
            </div>
            <div className="Description">
                <p>
                This pattern can be used in any visualization with complex marks, including area plots, maps, and radar charts.
                </p>
                <h4>D. Linear Marks</h4>
                <p>
                <a href=" https://www.perceptualedge.com/articles/visual_business_intelligence/coordinated_highlighting_in_context.pdf">Few (2010)</a> suggested highlighting linear marks by changing their position, because humans easily perceive motion. However, as Few noted, this approach does not scale well when there are many lines.
                </p>
                <p>
                An alternative is to highlight a proportion of the line, using vertices as origins, and either vertices or midpoints as terminations. The example below shows lines using both highlighting modes.
                </p>
                <Matrix type="linear" percentSelected={percentSelectedLinear} />
            </div>
            <div className="GridControls">
                <label>Selected Rows:</label>
                <Slider defaultValue={ percentSelectedDefault } step={ 0.01 } min={ 0 } max={ 1 }
                    valueLabelDisplay="auto" valueLabelFormat={percentFormat}
                    onChange={( event, value ) => { Matrix.clear(); setPercentSelectedLinear( value ); }} />
            </div>
            <div className="Description">
                <p>
                Lines are often overlaid on other marks, for example in area plots and bar charts. In such cases, highlighting by position may be preferable to maintain a consistent appearance. In complex visualizations with many lines, highlighting from vertices may perform better.
                </p>
                <p>
                These patterns can be used in any visualization with linear marks, such as line plots, or any visualization with overlaid lines.
                </p>
                <h4>E. Small Marks</h4>
                <p>
                Small marks lack sufficient area to highlight proportionally. As with linear marks, <a href="https://www.perceptualedge.com/articles/visual_business_intelligence/coordinated_highlighting_in_context.pdf">Few (2010)</a> noted that changing position works well for a few small marks, but does not scale to many.
                </p>
                <p>
                An alternative is to highlight small marks <strong><em>if any rows they represent are selected</em></strong>. The example below shows points using both highlighting modes.
                </p>
                <Matrix type="small" percentSelected={percentSelectedSmall} />
            </div>
            <div className="GridControls">
                <label>Selected Rows:</label>
                <Slider defaultValue={ percentSelectedDefault } step={ 0.01 } min={ 0 } max={ 1 }
                    valueLabelDisplay="auto" valueLabelFormat={percentFormat}
                    onChange={( event, value ) => { Matrix.clear(); setPercentSelectedSmall( value ); }} />
            </div>
            <div className="Description">
                <p>
                The example above shows clearly that highlighting by position gives the user more information. When highlighting by position is not feasible, highlighting if any rows are selected displays as much information as we can in a small area.
                </p>
                <p>
                Small marks don't occur only in scatter plots. Any visualization that uses mark size to represent some quantity may include both large and small marks -- some with insufficient area to show proportions. For example, this often occurs in bubble plots. In any visualization, when any marks have insufficient area to show proportions, they can be highlighted if any rows they represent are selected.
                </p>
                <p>
                These patterns can be used in any visualization that displays small marks, including scatter plots that aggregate rows, lines or bars with overlaid points, and bubble plots.
                </p>
                <h4>F. Mixed Marks</h4>
                <p>
                Box plots mix together marks of different shapes. Box plots have many variations; this study uses Tukey’s original design of boxes, whiskers, and outliers (Tukey, 1977).
                </p>
                <p>
                Visualization systems rarely support proportional highlighting in box plots. MANET and Mondrian recalculate the quartiles for the selected data and draw a second box plot on top of the first (Unwin et al., 1996; Theus and Urbanek, 2009). That is useful information, but it is not a proportion.
                </p>
                <p>
                By definition, the boxes and whiskers display data — specifically, all the data that are not outliers. Therefore, a proportion of this data can be highlighted.
                </p>
                <p>
                Naively, one could treat the boxes and whiskers as a single mark, highlighting a portion between the minimum and maximum extent of the whiskers. However, the boxes and whiskers are separate marks, so users will expect them to be highlighted separately. Highlighting separately also gives the user more information.
                </p>
                <p>
                Highlighting from origins at the lower values may meet users' expectations. Highlighting from the most prominent value, the median, may have more aesthetic appeal.  The example below shows box plots in both highlighting modes.
                </p>
                <Matrix type="mixed" percentSelected={percentSelectedMixed} />
            </div>
            <div className="GridControls">
                <label>Selected Rows:</label>
                <Slider defaultValue={ percentSelectedDefault } step={ 0.01 } min={ 0 } max={ 1 }
                    valueLabelDisplay="auto" valueLabelFormat={percentFormat}
                    onChange={( event, value ) => { Matrix.clear(); setPercentSelectedMixed( value ); }} />
            </div>
            <div className="Description">
                <p>
                Ties at the quartiles, if any, can be resolved by placing half the tied rows above and half below. If an odd number of rows are tied, then one side will get an extra row, but the proportions will be generally accurate within the user’s ability to judge.
                </p>
                <p>
                These patterns can be used for variations on box plots, such as quantile plots that display more quantiles along the whiskers. As with Tukey’s original design, the quantiles can be highlighted as individual marks.
                </p>
                <h2>Learnability</h2>
                <p>
                Learnability tests measured response time and accuracy to verify that users learned these designs for area plots, maps, bar charts, box plots highlighted from the median, histograms, heatmaps, and treemaps. Learnability tests showed strong evidence that speed improved over time and evidence that accuracy improved also.
                <p>
                <h2>Implementation</h2>
                <p>
                This project uses <a href="https://react.dev">React</a>, <a href="https://github.com/mui-org/material-ui">Material-UI</a>, and <a href="https://github.com/d3/d3">d3</a>.
                </p>
                <h2>Conclusion</h2>
                </p>
                Consistent highlighting in linked views eases learning and provides more information to the user. In all our visualizations of aggregated data, we should support proportional highlighting.
                </p>
                <h2>Further Reading</h2>
                <ul>
                    <li>Becker, R. and Cleveland, W. (1987), “Brushing Scatterplots”, Technometrics, 29, 2, 127-142.</li><br/>
                    <li>Few, S. (2007), “Save the Pies for Dessert”. Perceptual Edge. <a href="https://www.perceptualedge.com/articles/visual_business_intelligence/save_the_pies_for_dessert.pdf">https://www.perceptualedge.com/articles/visual_business_intelligence/save_the_pies_for_dessert.pdf</a>.</li><br/>
                    <li>Few, S. (2010). "Coordinated Highlighting in Context". Perceptual Edge. <a href=" https://www.perceptualedge.com/articles/visual_business_intelligence/coordinated_highlighting_in_context.pdf">https://www.perceptualedge.com/articles/visual_business_intelligence/coordinated_highlighting_in_context.pdf</a>.</li><br/>
                    <li>Few, S. (2016), “Information Visualization Research Projects That Would Benefit Practitioners”. Perceptual Edge. <a href="https://www.perceptualedge.com/blog/?p=2258">https://www.perceptualedge.com/blog/?p=2258</a>.</li><br/>
                    <li>JMP Statistical Discovery LLC (2024). Changing the Selection Mode of Markers. <a href="https://www.jmp.com/support/help/en/18.1/index.shtml#page/jmp/change-the-selection-mode-of-markers.shtml">https://www.jmp.com/support/help/en/18.1/index.shtml#page/jmp/change-the-selection-mode-of-markers.shtml</a>.</li><br/>
                    <li>McDonald, J. (1982), Interactive Graphics for Data Analysis. PhD thesis, Stanford University.</li><br/>
                    <li>Newton, C. (1978), “Graphics: from alpha to omega in data analysis”, in P. C. C. Wang (Ed.), Graphical Representation of Multivariate Data, New York, NY: Academic Press, 59–92.</li><br/>
                    <li>Shneiderman, B. (1996). The Eyes Have It: A Task by Data Type Taxonomy for Information Visualizations. In: Proceedings of the 1996 IEEE Symposium on Visual Languages, Boulder, CO, 336-343. Washington, DC: IEEE Computer Society.</li><br/>
                    <li>Stuetzle, W. (1987), “Plot windows”, Journal of the American Statistical Association, 82, 466-475.</li><br/>
                    <li>Theus, M. and Urbanek, S. (2009). Interactive Graphics for Data Analysis. Boca Raton, FL: CRC Press, 18-37, 70-78.</li><br/>
                    <li>Tukey, J. (1977), Exploratory Data Analysis, Reading, MA: Addison-Wesley, 39-42.</li><br/>
                    <li>Tufte, E. (1983), The Visual Display of Quantitative Information, Cheshire, CT: Graphics Press, 178.</li><br/>
                    <li>Unwin, A., Hawkins, G., Hofmann, H., et al. (1996). Interactive Graphics for Data Sets with Missing Values: MANET. Journal of Computational and Graphical Statistics; 5, 2: 113-122.</li><br/>
                </ul>
            </div>
        </div>
    );
}

export default App;
