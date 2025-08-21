import React, {Component} from 'react';

class Content extends Component {

    render(){
        console.log('Subject render');
        return(
            <article>
                <h2>{this.props.title}</h2>
                {this.props.desc}
                {/* <h2>HTML</h2>
        HTML is HyperText Markup Language. */}
            </article>
        );
    }
}

export default Content;